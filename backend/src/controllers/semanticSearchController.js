const {
  semanticSearch,
} = require("../services/semanticSearchService");

const searchDocuments = async (req, res) => {
  try {
    const { query } = req.body;

    // Validate query
    if (
      !query ||
      typeof query !== "string" ||
      !query.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Query is required",
      });
    }

    console.log(
      "Semantic search query:",
      query
    );

    // Perform semantic search
    const results =
      await semanticSearch(query);

    return res.status(200).json({
      success: true,
      query,
      results,
    });
  } catch (error) {
    console.error(
      "SEMANTIC SEARCH ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Semantic search failed",
    });
  }
};

module.exports = {
  searchDocuments,
};