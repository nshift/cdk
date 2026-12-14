import * as cdk from 'aws-cdk-lib';
export declare const createLambdaSchedule: (name: string, props: {
    stack: cdk.Stack;
    lambda: cdk.aws_lambda.Function;
    expression: string;
    retryAttempts?: 0 | 1 | 2;
}) => cdk.aws_events.Rule;
