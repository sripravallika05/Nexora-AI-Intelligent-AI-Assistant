const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const authRoutes = require("./routes/authRoutes");
const streamingRoute = require("./routes/streamingRoute");
const orchestratorRoute = require("./routes/orchestratorRoute");

const {
  authenticate,
} = require("./middleware/authMiddleware");

const {
  errorHandler,
} = require("./middleware/errorHandler");

const {
  requestLogger,
} = require("./middleware/requestLogger");

const {
  concurrencyLimiter,
} = require("./middleware/concurrencyLimiter");

const {
  aiSecurityMiddleware,
} = require("./middleware/aiSecurityMiddleware");

const {
  aiObservability,
} = require("./middleware/aiObservability");

const app = express();


// ==========================================
// REQUEST LOGGER
// ==========================================

app.use(
  requestLogger
);


// ==========================================
// CORS
// ==========================================

app.use(
  cors({
    origin:
      process.env.FRONTEND_URL,
  })
);


// ==========================================
// JSON BODY PARSER
// ==========================================

app.use(
  express.json({
    limit: "1mb",
  })
);


// ==========================================
// HEALTH CHECK
// ==========================================

app.get(
  "/",
  (req, res) => {
    res.json({
      message:
        "AI Chat Assistant API is running",
    });
  }
);


// ==========================================
// AUTHENTICATION ROUTES
// ==========================================

app.use(
  "/api/auth",
  authRoutes
);


// ==========================================
// AI RATE LIMITER
// ==========================================

const aiRateLimiter =
  rateLimit({
    windowMs:
      60 * 1000,

    max: 20,

    message: {
      success: false,

      message:
        "Too many AI requests. Please try again later.",
    },

    standardHeaders: true,

    legacyHeaders: false,
  });


// ==========================================
// STREAMING AI ROUTE
// ==========================================

app.use(
  "/api/ai",

  aiRateLimiter,

  authenticate,

  aiSecurityMiddleware,

  aiObservability,

  streamingRoute
);


// ==========================================
// UNIFIED AI ORCHESTRATOR ROUTE
// ==========================================

app.use(
  "/api/ai",

  aiRateLimiter,

  authenticate,

  aiSecurityMiddleware,

  aiObservability,

  concurrencyLimiter,

  orchestratorRoute
);


// ==========================================
// ERROR HANDLER
// ==========================================

app.use(
  errorHandler
);


// ==========================================
// EXPORT APP
// ==========================================

module.exports = app;