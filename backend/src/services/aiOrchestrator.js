const {
  generateAIResponse,
} = require("./aiService");

const {
  generateRAGResponse,
} = require("./ragService");

const {
  runFinalAgent,
} = require("../agents/finalAgent");

const detectRequestType = (message) => {
  const text = message.toLowerCase();

  if (
    text.includes("according to") ||
    text.includes("document") ||
    text.includes("pdf") ||
    text.includes("my notes") ||
    text.includes("company policy")
  ) {
    return "rag";
  }

  if (
    text.includes("plan") ||
    text.includes("steps") ||
    text.includes("research")
  ) {
    return "agent";
  }

  if (
    text.includes("calculate") ||
    text.includes("multiply") ||
    text.includes("divide") ||
    text.includes("subtract") ||
    text.includes("add")
  ) {
    return "tool";
  }

  return "chat";
};

const orchestrateRequest = async (
  message,
  sessionId = "default",
  mode = "general",
  context = ""
) => {
  if (
    !message ||
    typeof message !== "string"
  ) {
    throw new Error(
      "Message is required and must be a string."
    );
  }

  const requestType =
    detectRequestType(message);

  console.log(
    "\n=========================================="
  );

  console.log(
    "        AI REQUEST ORCHESTRATOR"
  );

  console.log(
    "=========================================="
  );

  console.log(
    "User:",
    message
  );

  console.log(
    "Detected request type:",
    requestType
  );

  console.log(
    "AI mode:",
    mode
  );

  console.log(
    "Context:",
    context ? "YES" : "NO"
  );

  // ========================================
  // NORMAL CHAT
  // ========================================

  if (
    requestType === "chat"
  ) {
    console.log(
      "Routing to: Gemini Chat"
    );

    const answer =
      await generateAIResponse(
        message,
        mode,
        context
      );

    return {
      type: "chat",
      answer,
    };
  }

  // ========================================
  // RAG
  // ========================================

  if (
    requestType === "rag"
  ) {
    console.log(
      "Routing to: RAG"
    );

    const result =
      await generateRAGResponse(
        message
      );

    return {
      type: "rag",
      answer:
        result.answer,
      sources:
        result.sources,
    };
  }

  // ========================================
  // TOOL
  // ========================================

  if (
    requestType === "tool"
  ) {
    console.log(
      "Routing to: Tool Calling"
    );

    const answer =
      await runFinalAgent(
        message,
        sessionId
      );

    return {
      type: "tool",
      answer,
    };
  }

  // ========================================
  // AGENT
  // ========================================

  if (
    requestType === "agent"
  ) {
    console.log(
      "Routing to: AI Agent"
    );

    const answer =
      await runFinalAgent(
        message,
        sessionId
      );

    return {
      type: "agent",
      answer,
    };
  }

  throw new Error(
    `Unsupported request type: ${requestType}`
  );
};

module.exports = {
  detectRequestType,
  orchestrateRequest,
};