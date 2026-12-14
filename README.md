# Welcome to your CDK TypeScript project

This is a blank project for CDK development with TypeScript.

The `cdk.json` file tells the CDK Toolkit how to execute your app.

## Useful commands

* `npm run build`   compile typescript to js
* `npm run watch`   watch for changes and compile
* `npm run test`    perform the jest unit tests
* `cdk deploy`      deploy this stack to your default AWS account/region
* `cdk diff`        compare deployed stack with current state
* `cdk synth`       emits the synthesized CloudFormation template

## CloudFront delivery from a private S3 bucket

```typescript
import { createBucket, createCloudFrontDistribution } from '@nshift/cdk'

const bucket = createBucket('DocumentBucket', stack)
const distribution = createCloudFrontDistribution('DocumentDistribution', stack, bucket)
```

Use `distribution.distributionDomainName` as the hostname for HTTPS links. CloudFront accepts GET and HEAD requests and signs requests to S3 with Origin Access Control. The bucket policy grants this distribution read access to objects. Anyone with a CloudFront URL can view the file.

Keep the bucket private when creating it. The helper does not remove public grants on an existing bucket. Uploads continue to use S3 permissions or presigned S3 URLs.

## Schedule a private Lambda

```typescript
import { createLambdaSchedule } from '@nshift/cdk'

createLambdaSchedule('DailyReminders', {
  stack,
  lambda: reminders,
  expression: 'cron(0 9 * * ? *)',
  retryAttempts: 0,
})
```

Use an EventBridge rate or UTC cron expression. The function receives the original event, including its scheduled `time`. EventBridge gets invoke permission scoped to this rule. An explicit `retryAttempts` applies to target delivery and the function's asynchronous invocations. Use it on a dedicated worker. Omit it to preserve the service defaults.
