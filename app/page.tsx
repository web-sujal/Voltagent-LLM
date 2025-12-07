"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { v4 as uuidv4 } from "uuid";

export default function Home() {
  const [input, setInput] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Generate conversation ID using UUID
    const conversationId = uuidv4(); // Generate conversation ID

    // Navigate to chat page with conversation ID
    router.push(
      `/c/${conversationId}?message=${encodeURIComponent(input.trim())}`
    );
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white">
      <div className="w-full max-w-2xl px-4">
        <h1 className="text-4xl font-bold text-center mb-8">
          What can I help you with?
        </h1>

        <form onSubmit={handleSubmit} className="w-full">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask your gym trainer anything..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
            />

            <button
              type="submit"
              className="px-9 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
            >
              Start
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
