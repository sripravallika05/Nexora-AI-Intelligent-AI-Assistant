const {
  generateRAGResponse,
} = require("../services/ragService");


// ==========================================
// RAG QUERY CONTROLLER
// ==========================================

const queryRAG = async (req, res) => {
  try {

    const {
      query,
      filters,
    } = req.body;


    // ==========================================
    // Validate query
    // ==========================================

    if (
      !query ||
      typeof query !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Query is required.",
      });
    }


    console.log(
      "\n========== RAG API REQUEST =========="
    );

    console.log(
      "Query:",
      query
    );

    console.log(
      "Filters:",
      filters || {}
    );


    // ==========================================
    // Generate RAG response
    // ==========================================

    const result =
      await generateRAGResponse(
        query,
        filters || {}
      );


    // ==========================================
    // Return response
    // ==========================================

    return res.status(200).json({
      success: true,
      query,
      filters: filters || {},
      answer: result.answer,
      sources: result.sources,
    });

  } catch (error) {

    console.error(
      "\n========== RAG API ERROR =========="
    );

    console.error(
      error
    );

    console.error(
      "Error message:",
      error.message
    );

    console.error(
      "Stack:",
      error.stack
    );


    return res.status(500).json({
      success: false,

      message:
        "Failed to process RAG query.",

      error:
        error.message,
    });
  }
};


// ==========================================
// EXPORT
// ==========================================

module.exports = {
  queryRAG,
};