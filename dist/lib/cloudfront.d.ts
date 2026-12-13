import * as cdk from 'aws-cdk-lib';
export declare const createCloudFrontDistribution: (name: string, stack: cdk.Stack, bucket: cdk.aws_s3.IBucket) => cdk.aws_cloudfront.Distribution;
