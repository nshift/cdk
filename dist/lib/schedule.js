"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.createLambdaSchedule = void 0;
const cdk = __importStar(require("aws-cdk-lib"));
const naming_1 = require("./naming");
const createLambdaSchedule = (name, props) => {
    const rule = new cdk.aws_events.Rule(props.stack, (0, naming_1.makeId)(name), {
        ruleName: (0, naming_1.makeName)(name),
        schedule: cdk.aws_events.Schedule.expression(props.expression),
    });
    if (props.retryAttempts !== undefined) {
        props.lambda.configureAsyncInvoke({ retryAttempts: props.retryAttempts });
    }
    rule.addTarget(new cdk.aws_events_targets.LambdaFunction(props.lambda, { retryAttempts: props.retryAttempts }));
    return rule;
};
exports.createLambdaSchedule = createLambdaSchedule;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2NoZWR1bGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi9saWIvc2NoZWR1bGUudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsaURBQWtDO0FBQ2xDLHFDQUEyQztBQUVwQyxNQUFNLG9CQUFvQixHQUFHLENBQ2xDLElBQVksRUFDWixLQUtDLEVBQ0QsRUFBRTtJQUNGLE1BQU0sSUFBSSxHQUFHLElBQUksR0FBRyxDQUFDLFVBQVUsQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDLEtBQUssRUFBRSxJQUFBLGVBQU0sRUFBQyxJQUFJLENBQUMsRUFBRTtRQUM5RCxRQUFRLEVBQUUsSUFBQSxpQkFBUSxFQUFDLElBQUksQ0FBQztRQUN4QixRQUFRLEVBQUUsR0FBRyxDQUFDLFVBQVUsQ0FBQyxRQUFRLENBQUMsVUFBVSxDQUFDLEtBQUssQ0FBQyxVQUFVLENBQUM7S0FDL0QsQ0FBQyxDQUFBO0lBQ0YsSUFBSSxLQUFLLENBQUMsYUFBYSxLQUFLLFNBQVMsRUFBRSxDQUFDO1FBQ3RDLEtBQUssQ0FBQyxNQUFNLENBQUMsb0JBQW9CLENBQUMsRUFBRSxhQUFhLEVBQUUsS0FBSyxDQUFDLGFBQWEsRUFBRSxDQUFDLENBQUE7SUFDM0UsQ0FBQztJQUNELElBQUksQ0FBQyxTQUFTLENBQUMsSUFBSSxHQUFHLENBQUMsa0JBQWtCLENBQUMsY0FBYyxDQUFDLEtBQUssQ0FBQyxNQUFNLEVBQUUsRUFBRSxhQUFhLEVBQUUsS0FBSyxDQUFDLGFBQWEsRUFBRSxDQUFDLENBQUMsQ0FBQTtJQUMvRyxPQUFPLElBQUksQ0FBQTtBQUNiLENBQUMsQ0FBQTtBQWxCWSxRQUFBLG9CQUFvQix3QkFrQmhDIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0ICogYXMgY2RrIGZyb20gJ2F3cy1jZGstbGliJ1xuaW1wb3J0IHsgbWFrZUlkLCBtYWtlTmFtZSB9IGZyb20gJy4vbmFtaW5nJ1xuXG5leHBvcnQgY29uc3QgY3JlYXRlTGFtYmRhU2NoZWR1bGUgPSAoXG4gIG5hbWU6IHN0cmluZyxcbiAgcHJvcHM6IHtcbiAgICBzdGFjazogY2RrLlN0YWNrXG4gICAgbGFtYmRhOiBjZGsuYXdzX2xhbWJkYS5GdW5jdGlvblxuICAgIGV4cHJlc3Npb246IHN0cmluZ1xuICAgIHJldHJ5QXR0ZW1wdHM/OiAwIHwgMSB8IDJcbiAgfVxuKSA9PiB7XG4gIGNvbnN0IHJ1bGUgPSBuZXcgY2RrLmF3c19ldmVudHMuUnVsZShwcm9wcy5zdGFjaywgbWFrZUlkKG5hbWUpLCB7XG4gICAgcnVsZU5hbWU6IG1ha2VOYW1lKG5hbWUpLFxuICAgIHNjaGVkdWxlOiBjZGsuYXdzX2V2ZW50cy5TY2hlZHVsZS5leHByZXNzaW9uKHByb3BzLmV4cHJlc3Npb24pLFxuICB9KVxuICBpZiAocHJvcHMucmV0cnlBdHRlbXB0cyAhPT0gdW5kZWZpbmVkKSB7XG4gICAgcHJvcHMubGFtYmRhLmNvbmZpZ3VyZUFzeW5jSW52b2tlKHsgcmV0cnlBdHRlbXB0czogcHJvcHMucmV0cnlBdHRlbXB0cyB9KVxuICB9XG4gIHJ1bGUuYWRkVGFyZ2V0KG5ldyBjZGsuYXdzX2V2ZW50c190YXJnZXRzLkxhbWJkYUZ1bmN0aW9uKHByb3BzLmxhbWJkYSwgeyByZXRyeUF0dGVtcHRzOiBwcm9wcy5yZXRyeUF0dGVtcHRzIH0pKVxuICByZXR1cm4gcnVsZVxufVxuIl19