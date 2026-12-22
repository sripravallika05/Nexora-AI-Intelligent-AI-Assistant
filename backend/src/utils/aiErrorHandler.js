const getAIErrorResponse = (error) => {
  console.error("\n========== AI ERROR ==========");
  console.error(error);
  console.error("==============================");

  const message = error?.message || "";

  // ======================================
  // 429 - QUOTA / RATE LIMIT
  // ======================================

  if (
    error?.status === 429 ||
    error?.code === 429 ||
    message.toLowerCase().includes("quota") ||
    message.toLowerCase().includes("rate limit")
  ) {
    return {
      statusCode: 429,
      message:
        "The AI service quota has been reached. Please try again later.",
    };
  }

  // ======================================
  // 503 - GEMINI TEMPORARILY UNAVAILABLE
  // ======================================

  if (
    error?.status === 503 ||
    error?.code === 503 ||
    message.toLowerCase().includes("temporarily unavailable") ||
    message.toLowerCase().includes("high demand")
  ) {
    return {
      statusCode: 503,
      message:
        "The AI service is temporarily unavailable because Gemini is experiencing high demand. Please try again later.",
    };
  }

  // ======================================
  // 504 - TIMEOUT
  // ======================================

  if (
    error?.status === 504 ||
    error?.code === 504 ||
    message.toLowerCase().includes("timed out") ||
    message.toLowerCase().includes("timeout")
  ) {
    return {
      statusCode: 504,
      message:
        "The AI service took too long to respond. Please try again.",
    };
  }

  // ======================================
  // NETWORK ERROR
  // ======================================

  if (
    message.toLowerCase().includes("fetch failed") ||
    message.toLowerCase().includes("network") ||
    message.toLowerCase().includes("econnreset")
  ) {
    return {
      statusCode: 503,
      message:
        "The AI service is temporarily unavailable. Please try again.",
    };
  }

  // ======================================
  // DEFAULT ERROR
  // ======================================

  return {
    statusCode: 500,
    message:
      "Something went wrong while processing your AI request.",
  };
};

module.exports = {
  getAIErrorResponse,
};