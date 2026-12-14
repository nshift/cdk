import * as cdk from 'aws-cdk-lib'
import { Template } from 'aws-cdk-lib/assertions'
import { createLambdaSchedule, makeName } from './index'

test('sends a scheduled event to the private worker with permission scoped to the rule', () => {
  const stack = new cdk.Stack(new cdk.App(), 'Schedules')
  const worker = new cdk.aws_lambda.Function(stack, 'Worker', {
    runtime: cdk.aws_lambda.Runtime.NODEJS_24_X,
    handler: 'index.handler',
    code: cdk.aws_lambda.Code.fromInline('exports.handler = async event => event.time'),
  })
  const rule = createLambdaSchedule('Daily', {
    stack,
    lambda: worker,
    expression: 'cron(0 9 * * ? *)',
    retryAttempts: 0,
  })
  const template = Template.fromStack(stack)
  template.hasResourceProperties('AWS::Events::Rule', {
    Name: makeName('Daily'),
    ScheduleExpression: 'cron(0 9 * * ? *)',
    State: 'ENABLED',
    Targets: [{ Arn: stack.resolve(worker.functionArn), RetryPolicy: { MaximumRetryAttempts: 0 } }],
  })
  const [schedule] = Object.values(template.findResources('AWS::Events::Rule'))
  expect(schedule.Properties.Targets[0]).not.toHaveProperty('Input')
  template.hasResourceProperties('AWS::Lambda::Permission', {
    Action: 'lambda:InvokeFunction',
    Principal: 'events.amazonaws.com',
    SourceArn: stack.resolve(rule.ruleArn),
    FunctionName: stack.resolve(worker.functionArn),
  })
  template.hasResourceProperties('AWS::Lambda::EventInvokeConfig', { MaximumRetryAttempts: 0 })
  template.resourceCountIs('AWS::ApiGatewayV2::Route', 0)
})
