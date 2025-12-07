import { contextManager } from "@/lib/context-manager";
import { gymTrainerAgent, SYSTEM_PROMPT } from "@/lib/voltagent-setup";
import { streamText } from "ai";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { message, sessionId } = await req.json();

    if (!message || !sessionId) {
      return new Response("Missing message or sessionId", { status: 400 });
    }

    // Get messages from context (user/assistant only, no system)
    const contextMessages = contextManager.getMessages(sessionId);

    // Add user message to context BEFORE calling API
    contextManager.addMessage(sessionId, "user", message);

    // Build messages array with system prompt + context
    const messages = [
      { role: "system" as const, content: SYSTEM_PROMPT },
      ...contextMessages.map((msg) => ({
        role: msg.role as "user" | "assistant",
        content: msg.content,
      })),
    ];

    // Use the model from the agent (or agent's model property)
    // VoltAgent Agent has a .model property we can use
    const result = await streamText({
      model: gymTrainerAgent.model, // Access the model from agent
      messages: messages,
    });

    // Create streaming response
    const encoder = new TextEncoder();
    let fullResponse = "";

    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of result.textStream) {
            fullResponse += chunk;
            controller.enqueue(encoder.encode(chunk));
          }

          // Save assistant response to context after streaming completes
          contextManager.addMessage(sessionId, "assistant", fullResponse);

          controller.close();
        } catch (error) {
          console.error("Streaming error:", error);
          controller.error(error);
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
