const {
  generateAIResponse,
} = require("../services/aiService");

const {
  isPromptInjection,
  sanitizePrompt,
} = require("../utils/promptSecurity");

const chat = async (req, res) => {
  try {
    const {
      message,
      mode,
      context,
    } = req.body;

    // ==========================================
    // VALIDATE MESSAGE
    // ==========================================

    if (
      !message ||
      typeof message !== "string" ||
      !message.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    // ==========================================
    // PROMPT SECURITY
    // ==========================================

    const cleanMessage =
      sanitizePrompt(message);

    if (isPromptInjection(cleanMessage)) {
      console.warn(
        "PROMPT INJECTION DETECTED:",
        cleanMessage
      );

      return res.status(400).json({
        success: false,
        message:
          "Your request contains instructions that may attempt to override the AI's system instructions.",
      });
    }

    // ==========================================
    // ALLOWED MODES
    // ==========================================

    const allowedModes = [
      "general",
      "programming",
      "codeReviewer",
      "interview",
      "structured",
    ];

    const selectedMode =
      allowedModes.includes(mode)
        ? mode
        : "general";

    // ==========================================
    // CONTEXT VALIDATION
    // ==========================================

    const cleanContext =
      typeof context === "string"
        ? context.trim()
        : "";

    console.log(
      "AI MODE:",
      selectedMode
    );

    console.log(
      "CONTEXT PROVIDED:",
      cleanContext
        ? "YES"
        : "NO"
    );

    // ==========================================
    // GENERATE AI RESPONSE
    // ==========================================

    const reply =
      await generateAIResponse(
        cleanMessage,
        selectedMode,
        cleanContext
      );

    // ==========================================
    // SUCCESS RESPONSE
    // ==========================================

    return res.status(200).json({
      success: true,
      reply,
      mode: selectedMode,
    });
  } catch (error) {
    console.error(
      "AI CONTROLLER ERROR:",
      error
    );

    return res.status(
      error.status || 500
    ).json({
      success: false,
      message:
        error.message ||
        "Failed to generate AI response",
    });
  }
};

module.exports = {
  chat,
};