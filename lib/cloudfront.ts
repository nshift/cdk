import * as cdk from 'aws-cdk-lib'
import { makeId } from './naming'

export const createCloudFrontDistribution = (name: string, stack: cdk.Stack, bucket: cdk.aws_s3.IBucket) =>
  new cdk.aws_cloudfront.Distribution(stack, makeId(name), {
    defaultBehavior: {
      origin: cdk.aws_cloudfront_origins.S3BucketOrigin.withOriginAccessControl(bucket),
      allowedMethods: cdk.aws_cloudfront.AllowedMethods.ALLOW_GET_HEAD,
      viewerProtocolPolicy: cdk.aws_cloudfront.ViewerProtocolPolicy.HTTPS_ONLY,
    },
  })
