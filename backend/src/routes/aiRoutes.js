const express = require("express");
const { chat } = require("../controllers/aiController");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: AI
 *   description: AI Chat Assistant APIs
 */

/**
 * @swagger
 * /api/ai/chat:
 *   post:
 *     summary: Send a message to the AI assistant
 *     tags:
 *       - AI
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - message
 *             properties:
 *               message:
 *                 type: string
 *                 example: Explain inheritance in Java
 *
 *               mode:
 *                 type: string
 *                 enum:
 *                   - general
 *                   - programming
 *                   - codeReviewer
 *                   - interview
 *                   - structured
 *                 example: programming
 *
 *     responses:
 *       200:
 *         description: AI response generated successfully
 *
 *       400:
 *         description: Message is required
 *
 *       500:
 *         description: Failed to generate AI response
 */

router.post("/chat", chat);

module.exports = router;