// In-memory session storage for chat context
// MongoDB-friendly structure - easy to migrate later
export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
  timestamp?: Date;
}

export interface Session {
  sessionId: string;
  messages: ChatMessage[];
  createdAt: Date;
}

class ContextManager {
  private sessions: Map<string, Session> = new Map();

  getSession(sessionId: string): Session | null {
    return this.sessions.get(sessionId) || null;
  }

  createSession(sessionId: string): Session {
    const session: Session = {
      sessionId,
      messages: [],
      createdAt: new Date(),
    };

    this.sessions.set(sessionId, session);
    return session;
  }

  addMessage(
    sessionId: string,
    role: "user" | "assistant",
    content: string
  ): void {
    const session = this.getSession(sessionId) || this.createSession(sessionId);
    session.messages.push({
      role,
      content,
      timestamp: new Date(),
    });
  }

  getMessages(sessionId: string): ChatMessage[] {
    const session = this.getSession(sessionId) || this.createSession(sessionId);
    return session.messages;
  }

  clearSession(sessionId: string): void {
    this.sessions.delete(sessionId);
  }
}

export const contextManager = new ContextManager();
