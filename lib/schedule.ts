import * as cdk from 'aws-cdk-lib'
import { makeId, makeName } from './naming'

export const createLambdaSchedule = (
  name: string,
  props: {
    stack: cdk.Stack
    lambda: cdk.aws_lambda.Function
    expression: string
    retryAttempts?: 0 | 1 | 2
  }
) => {
  const rule = new cdk.aws_events.Rule(props.stack, makeId(name), {
    ruleName: makeName(name),
    schedule: cdk.aws_events.Schedule.expression(props.expression),
  })
  if (props.retryAttempts !== undefined) {
    props.lambda.configureAsyncInvoke({ retryAttempts: props.retryAttempts })
  }
  rule.addTarget(new cdk.aws_events_targets.LambdaFunction(props.lambda, { retryAttempts: props.retryAttempts }))
  return rule
}
