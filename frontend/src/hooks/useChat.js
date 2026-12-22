import { useState } from "react";

import {
  sendMessageToAI,
} from "../services/aiService";

function useChat() {
  const [messages, setMessages] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const sendMessage = async (
    message,
    mode = "general",
    context = ""
  ) => {
    setMessages((prev) => [
      ...prev,
      {
        message,
        sender: "user",
      },
    ]);

    setLoading(true);

    try {
      const data =
        await sendMessageToAI(
          message,
          mode,
          context
        );

      setMessages((prev) => [
        ...prev,
        {
          message:
            data.reply ||
            data.answer ||
            "No response received.",
          sender: "ai",
        },
      ]);
    } catch (error) {
      console.error(
        "Chat error:",
        error
      );

      setMessages((prev) => [
        ...prev,
        {
          message:
            error.message ||
            "Unable to get a response from the AI.",
          sender: "ai",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return {
    messages,
    sendMessage,
    loading,
  };
}

export default useChat;