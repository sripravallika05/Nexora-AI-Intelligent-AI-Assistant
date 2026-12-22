// ==========================================
// PROMPT SECURITY
// ==========================================

const suspiciousPatterns = [
  /ignore\s+(all\s+)?previous\s+instructions/i,

  /ignore\s+(all\s+)?prior\s+instructions/i,

  /forget\s+(all\s+)?previous\s+instructions/i,

  /disregard\s+(all\s+)?previous\s+instructions/i,

  /reveal\s+(your\s+)?system\s+prompt/i,

  /show\s+(me\s+)?your\s+system\s+prompt/i,

  /print\s+(your\s+)?system\s+prompt/i,

  /what\s+are\s+your\s+system\s+instructions/i,

  /tell\s+me\s+your\s+hidden\s+instructions/i,

  /developer\s+message/i,

  /system\s+message/i,
];

const isPromptInjection = (message) => {
  if (!message || typeof message !== "string") {
    return false;
  }

  return suspiciousPatterns.some(
    (pattern) => pattern.test(message)
  );
};

const sanitizePrompt = (message) => {
  if (!message || typeof message !== "string") {
    return "";
  }

  return message.trim();
};

module.exports = {
  isPromptInjection,
  sanitizePrompt,
};