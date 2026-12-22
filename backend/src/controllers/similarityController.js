const {
  generateEmbedding,
} = require("../services/embeddingService");

const {
  cosineSimilarity,
} = require("../utils/similarity");

const compareTexts = async (req, res) => {
  try {
    const {
      textA,
      textB,
    } = req.body;

    if (
      !textA ||
      typeof textA !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "textA is required",
      });
    }

    if (
      !textB ||
      typeof textB !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "textB is required",
      });
    }

    console.log(
      "Generating embedding for text A..."
    );

    const embeddingA =
      await generateEmbedding(textA);

    console.log(
      "Generating embedding for text B..."
    );

    const embeddingB =
      await generateEmbedding(textB);

    const similarity =
      cosineSimilarity(
        embeddingA,
        embeddingB
      );

    return res.status(200).json({
      success: true,
      textA,
      textB,
      similarity,
    });
  } catch (error) {
    console.error(
      "SIMILARITY ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Failed to compare texts",
    });
  }
};

module.exports = {
  compareTexts,
};