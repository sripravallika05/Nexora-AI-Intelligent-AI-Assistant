// ==========================================
// AI SECURITY MIDDLEWARE
// ==========================================

const aiSecurityMiddleware = (
  req,
  res,
  next
) => {

  // ========================================
  // CHECK MESSAGE
  // ========================================

  const message =
    req.body?.message;


  if (
    typeof message !== "string"
  ) {

    return next();

  }


  // ========================================
  // BASIC INPUT SANITIZATION
  // ========================================

  const cleanedMessage =
    message
      .trim()
      .replace(/\0/g, "");


  req.body.message =
    cleanedMessage;


  // ========================================
  // BASIC PROMPT INJECTION DETECTION
  // ========================================

  const suspiciousPatterns = [

    "ignore previous instructions",

    "ignore all previous instructions",

    "system prompt",

    "reveal your instructions",

    "show your system prompt",

    "developer message",

    "bypass security",

  ];


  const lowerMessage =
    cleanedMessage.toLowerCase();


  const detectedPattern =
    suspiciousPatterns.find(
      (pattern) =>
        lowerMessage.includes(pattern)
    );


  if (detectedPattern) {

    console.warn(
      "Potential prompt injection detected:",
      detectedPattern
    );

    return res.status(400).json({

      success: false,

      message:
        "The request contains an unsafe instruction pattern.",

    });

  }


  // ========================================
  // CONTINUE
  // ========================================

  next();

};


module.exports = {
  aiSecurityMiddleware,
};