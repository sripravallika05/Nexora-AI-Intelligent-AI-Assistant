const {
  generateEmbedding,
} = require("../services/embeddingService");

const createEmbedding = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || typeof text !== "string") {
      return res.status(400).json({
        success: false,
        message: "Text is required",
      });
    }

    const embedding =
      await generateEmbedding(text);

    return res.status(200).json({
      success: true,
      text,
      dimensions: embedding.length,
      embedding,
    });
  } catch (error) {
    console.error(
      "EMBEDDING ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Failed to generate embedding",
    });
  }
};

module.exports = {
  createEmbedding,
};