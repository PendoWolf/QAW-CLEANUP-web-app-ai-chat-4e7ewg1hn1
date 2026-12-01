/// <reference types="vite/client" />

// Pendo agent analytics. The Pendo agent may not be loaded, so callers use window.pendo?.
interface Window {
  pendo?: {
    trackAgent: (eventType: "prompt" | "agent_response" | "user_reaction", metadata: object) => void;
  };
}
