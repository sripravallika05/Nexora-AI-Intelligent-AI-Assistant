const express = require("express");

const {
  evaluatePrompts,
} = require("../controllers/evaluationController");

const router =
  express.Router();

/**
 * @swagger
 * /api/evaluation/run:
 *   get:
 *     summary: Run prompt evaluation tests
 *     tags:
 *       - Evaluation
 *     responses:
 *       200:
 *         description: Prompt evaluation completed
 *       500:
 *         description: Prompt evaluation failed
 */

router.get(
  "/run",
  evaluatePrompts
);

module.exports = router;