import { useState } from "react";

import ChatInput from "./ChatInput";
import Message from "./Message";

import useChat from "../hooks/useChat";

function ChatBox() {
  const {
    messages,
    sendMessage,
    loading,
  } = useChat();

  const [mode, setMode] =
    useState("general");

  const [context, setContext] =
    useState("");

  const handleSend = (message) => {
    sendMessage(
      message,
      mode,
      context
    );
  };

  return (
    <div>
      <h2>
        AI Chat Assistant
      </h2>

      {/* ============================
          AI MODE
      ============================ */}

      <div>
        <label htmlFor="mode">
          Choose AI Mode:
        </label>

        <select
          id="mode"
          value={mode}
          onChange={(e) =>
            setMode(e.target.value)
          }
        >
          <option value="general">
            General
          </option>

          <option value="programming">
            Programming
          </option>

          <option value="codeReviewer">
            Code Reviewer
          </option>

          <option value="interview">
            Interview Coach
          </option>

          <option value="structured">
            Structured Output
          </option>
        </select>
      </div>

      {/* ============================
          CONTEXT
      ============================ */}

      <div>
        <label htmlFor="context">
          Additional Context:
        </label>

        <br />

        <textarea
          id="context"
          value={context}
          onChange={(e) =>
            setContext(e.target.value)
          }
          placeholder="Enter information that the AI should use when answering..."
          rows="5"
          cols="50"
        />
      </div>

      {/* ============================
          CHAT MESSAGES
      ============================ */}

      <div>
        {messages.map(
          (msg, index) => (
            <Message
              key={index}
              message={msg.message}
              sender={msg.sender}
            />
          )
        )}

        {loading && (
          <p>
            AI is thinking...
          </p>
        )}
      </div>

      {/* ============================
          CHAT INPUT
      ============================ */}

      <ChatInput
        onSend={handleSend}
      />
    </div>
  );
}

export default ChatBox;