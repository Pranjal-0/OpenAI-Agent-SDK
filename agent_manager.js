import 'dotenv/config';
import { Agent, run, tool } from '@openai/agents';
import {z} from 'zod';
import fs from 'node:fs/promises';


const processRefund = tool({
  name: 'process_refund',
  description: `This tool processes the refund for a customer`,
  parameters: z.object({
    customerId: z.string().describe('id of the customer'),
    reason: z.string().describe('reason for refund'),
  }),
    execute: async function ({ customerId, reason }) {
    await fs.appendFile(
      './refunds.txt',
      `Refund for Customer having ID ${customerId} for ${reason}`,
      'utf-8'
    );
    return { refundIssued: true };
  },
});




const fetchAvailablePlans = tool({
    name:'fetch_available_plans',
    description:'fetch the available plans for internet',
    parameters: z.object({}),
    execute: async function () {
        return[
            {plan_id :'1',price_inr:399,speed:'30MB/s'},
        
            {plan_id :'2',price_inr:93,speed:'7MB/s'},

            {plan_id :'3',price_inr:699,speed:'1000MB/s'},
        ]
    }
})

const refundAgent = new Agent({
  name: 'Refund Agent',
  instructions: `You are expert in issuing refunds to the customer`,
  tools: [processRefund],
});

const salesAgent = new Agent({
    name: 'Sales Agent',
    instructions: `
        You are an expert sales agent for an internet broadband company.Talk to the user and help them with what they need.
        `,
    tools:[fetchAvailablePlans,
        refundAgent.asTool({
            toolName:'refund-expert',
            toolDescription:'handles refund questions and requests'
        })
    ]

})


async function runAgent(query='') {
    const result = await run(salesAgent,query);
    console.log(result.finalOutput)
}

runAgent(`abc123 reason is internet spedd is not good`)