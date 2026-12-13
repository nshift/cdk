import * as cdk from 'aws-cdk-lib'
import { Match, Template } from 'aws-cdk-lib/assertions'
import { createBucket, createCloudFrontDistribution, createStack } from './index'

test('serves private S3 objects over HTTPS through the named distribution only', () => {
  const stack = createStack('DocumentDelivery', new cdk.App())
  const bucket = createBucket('DocumentBucket', stack)
  const distribution = createCloudFrontDistribution('DocumentDistribution', stack, bucket)
  const template = Template.fromStack(stack)

  template.resourceCountIs('AWS::S3::Bucket', 1)
  template.resourceCountIs('AWS::CloudFront::OriginAccessControl', 1)
  template.hasResourceProperties('AWS::CloudFront::OriginAccessControl', {
    OriginAccessControlConfig: {
      OriginAccessControlOriginType: 's3',
      SigningBehavior: 'always',
      SigningProtocol: 'sigv4',
    },
  })
  const [control] = Object.keys(template.findResources('AWS::CloudFront::OriginAccessControl'))
  template.hasResourceProperties('AWS::CloudFront::Distribution', {
    DistributionConfig: {
      Enabled: true,
      DefaultCacheBehavior: { AllowedMethods: ['GET', 'HEAD'], ViewerProtocolPolicy: 'https-only' },
      Origins: [
        {
          DomainName: stack.resolve(bucket.bucketRegionalDomainName),
          OriginAccessControlId: { 'Fn::GetAtt': [control, 'Id'] },
          S3OriginConfig: { OriginAccessIdentity: '' },
        },
      ],
    },
  })
  template.hasResourceProperties('AWS::S3::BucketPolicy', {
    Bucket: stack.resolve(bucket.bucketName),
    PolicyDocument: {
      Statement: Match.arrayEquals([
        {
          Action: 's3:GetObject',
          Condition: { StringEquals: { 'AWS:SourceArn': stack.resolve(distribution.distributionArn) } },
          Effect: 'Allow',
          Principal: { Service: 'cloudfront.amazonaws.com' },
          Resource: stack.resolve(bucket.arnForObjects('*')),
        },
      ]),
    },
  })
})
