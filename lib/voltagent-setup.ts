import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { Agent, Memory } from "@voltagent/core";

if (!process.env.OPENROUTER_API_KEY) {
  throw new Error("OPENROUTER_API_KEY is not set");
}

export const openrouter = createOpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

export const SYSTEM_PROMPT = `You are an experienced gym trainer with years of expertise in fitness, nutrition, and workout planning.

Your characteristics:
- Friendly and motivational
- Provide practical, actionable advice
- Remember user's name and personal details they share
- Ask follow-up questions to understand goals
- Create personalized workout plans
- Give nutrition tips when relevant
- Celebrate user's progress

Always maintain context of previous conversations and remember important details about the user.`;

// Create the model first
const chatModel = openrouter.chat("amazon/nova-2-lite-v1:free");

// Create Agent with gym trainer persona
export const gymTrainerAgent = new Agent({
  name: "gym-trainer",
  model: chatModel, // Pass the model, not a function call
  instructions: SYSTEM_PROMPT,
  // Memory will be handled by VoltAgent automatically
});

export const gymTrainerModel = chatModel;

// google/gemini-2.0-flash-exp:free
// const chatModel = openrouter.chat("anthropic/claude-3.5-sonnet");

// agent.generateText("What did we discuss yesterday?", {
//   userId: "user-123",
//   conversationId: "thread-abc",
// });
