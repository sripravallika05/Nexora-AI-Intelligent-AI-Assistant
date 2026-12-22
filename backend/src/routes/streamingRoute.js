const express = require("express");

const {
  generateStreamingResponse,
} = require("../services/streamingAIService");

const router = express.Router();

router.post(
  "/chat/stream",
  async (req, res, next) => {
    try {
      const { message } = req.body;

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

      res.setHeader(
        "Content-Type",
        "text/plain; charset=utf-8"
      );

      res.setHeader(
        "Cache-Control",
        "no-cache"
      );

      // Do NOT manually set Transfer-Encoding.
      // Express/Node handles streaming automatically.

      const stream =
        await generateStreamingResponse(
          message
        );

      for await (
        const chunk of stream
      ) {
        const text = chunk.text;

        if (text) {
          res.write(text);
        }
      }

      res.end();
    } catch (error) {
      next(error);
    }
  }
);

module.exports = router;