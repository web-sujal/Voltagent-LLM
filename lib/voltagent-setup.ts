import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { Agent, Memory } from "@voltagent/core";

if (!process.env.OPENROUTER_API_KEY) {
  throw new Error("OPENROUTER_API_KEY is not set");
}

const openrouter = createOpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

// google/gemini-2.0-flash-exp:free
const chatModel = openrouter.chat("anthropic/claude-3.5-sonnet");

// Create VoltAgent with gym trainer persona
// export const gymTrainerAgent = createVoltAgent({
//   model: openrouter.chat('anthropic/claude-3.5-sonnet'), // You can change this model
//   systemPrompt: `You are an experienced gym trainer with years of expertise in fitness, nutrition, and workout planning.

// Your characteristics:
// - Friendly and motivational
// - Provide practical, actionable advice
// - Remember user's name and personal details
// - Ask follow-up questions to understand goals
// - Create personalized workout plans
// - Give nutrition tips when relevant
// - Celebrate user's progress

// Always maintain context of previous conversations and remember important details about the user.`,
// });
