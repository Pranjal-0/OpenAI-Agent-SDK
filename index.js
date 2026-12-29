import 'dotenv/config';
import { Agent, run } from '@openai/agents';


console.log(
  'API Key loaded:',
  !!process.env.OPENAI_API_KEY
);

const helloAgent = new Agent({
  name: 'Hello Agent',
  instructions: 'You are an agent who always greets the user by their name.',
});

async function main() {
  const result = await run(
    helloAgent,
    'Hey there, my name is Pranjal.'
  );

  console.log(result.finalOutput);
}

main();