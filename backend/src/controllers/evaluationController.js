const {
  runAllTests,
} = require("../evaluation/evaluationService");

const {
  promptTests,
} = require("../evaluation/promptTests");

// ==========================================
// RUN PROMPT EVALUATION
// ==========================================

const evaluatePrompts = async (
  req,
  res
) => {
  try {
    console.log(
      "Starting prompt evaluation..."
    );

    const results =
      await runAllTests(
        promptTests
      );

    console.log(
      "Prompt evaluation completed."
    );

    return res.status(200).json({
      success: true,

      evaluation: results,
    });
  } catch (error) {
    console.error(
      "EVALUATION ERROR:",
      error
    );

    return res.status(500).json({
      success: false,

      message:
        error.message ||
        "Prompt evaluation failed",
    });
  }
};

module.exports = {
  evaluatePrompts,
};