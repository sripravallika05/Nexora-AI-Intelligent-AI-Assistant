const express = require("express");

const {
  orchestrateRequest,
} = require("../services/aiOrchestrator");

const {
  getOrCreateSession,
} = require("../services/sessionService");

const {
  getAIErrorResponse,
} = require("../utils/aiErrorHandler");

const router = express.Router();

router.post(
  "/orchestrate",
  async (req, res, next) => {
    try {
      const {
        message,
        sessionId,
        mode,
        context,
      } = req.body;

      if (
        !message ||
        typeof message !== "string"
      ) {
        const error = new Error(
          "Message is required and must be a string."
        );

        error.statusCode = 400;

        throw error;
      }

      if (message.length > 5000) {
        const error = new Error(
          "Message cannot exceed 5000 characters."
        );

        error.statusCode = 400;

        throw error;
      }

      const activeSession =
        getOrCreateSession(
          sessionId || "default"
        );

      console.log(
        "Active session:",
        activeSession.sessionId
      );

      console.log(
        "AI mode:",
        mode || "general"
      );

      console.log(
        "Context provided:",
        context ? "YES" : "NO"
      );

      const result =
        await orchestrateRequest(
          message,
          activeSession.sessionId,
          mode,
          context
        );

      res.json({
        success: true,

        sessionId:
          activeSession.sessionId,

        type:
          result.type,

        answer:
          result.answer,

        sources:
          result.sources || [],
      });
    } catch (error) {
      if (error.statusCode) {
        return next(error);
      }

      const safeError =
        getAIErrorResponse(
          error
        );

      res.status(
        safeError.statusCode
      ).json({
        success: false,

        message:
          safeError.message,
      });
    }
  }
);

module.exports = router;