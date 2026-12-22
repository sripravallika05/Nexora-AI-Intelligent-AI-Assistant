const {
  generateEmbedding,
} = require("./embeddingService");

const {
  retrieveRelevantChunks,
} = require("./retrievalService");

const {
  buildRetrievedContext,
  buildGroundingPrompt,
} = require("./contextService");

const {
  generateAIResponse,
} = require("./aiService");


// ==========================================
// GENERATE RAG RESPONSE
// ==========================================

const generateRAGResponse = async (
  query,
  filters = {}
) => {

  // ==========================================
  // Validate query
  // ==========================================

  if (
    !query ||
    typeof query !== "string"
  ) {
    throw new Error(
      "Query is required"
    );
  }


  console.log(
    "\n=========================================="
  );

  console.log(
    "RAG QUERY:",
    query
  );

  console.log(
    "RAG FILTERS:",
    filters
  );


  // ==========================================
  // STEP 1: Generate query embedding
  // ==========================================

  const queryEmbedding =
    await generateEmbedding(
      query
    );

  console.log(
    "Query embedding generated successfully."
  );


  // ==========================================
  // STEP 2: Retrieve relevant chunks
  // ==========================================

  const topResults =
    retrieveRelevantChunks(
      queryEmbedding,
      3,
      filters
    );


  console.log(
    "Retrieved chunks:",
    topResults
  );


  // ==========================================
  // STEP 3: Handle no relevant information
  // ==========================================

  if (
    topResults.length === 0
  ) {

    return {
      answer:
        "I don't have enough information in the provided documents.",

      sources: [],
    };
  }


  // ==========================================
  // STEP 4: Build retrieved context
  // ==========================================

  const retrievedContext =
    buildRetrievedContext(
      topResults
    );


  console.log(
    "RETRIEVED CONTEXT:",
    retrievedContext
  );


  // ==========================================
  // STEP 5: Build grounded prompt
  // ==========================================

  const groundedPrompt =
    buildGroundingPrompt(
      retrievedContext
    );


  // ==========================================
  // STEP 6: Generate grounded answer
  // ==========================================

  const answer =
    await generateAIResponse(
      query,
      "general",
      groundedPrompt
    );


  // ==========================================
  // STEP 7: Build source information
  // ==========================================

  const sources =
    topResults.map(
      (result) => ({
        id:
          result.id,

        documentId:
          result.documentId,

        title:
          result.title,

        chunkIndex:
          result.chunkIndex,

        similarity:
          Number(
            result.similarity.toFixed(4)
          ),

        text:
          result.text,
      })
    );


  // ==========================================
  // STEP 8: Return response
  // ==========================================

  return {
    answer,
    sources,
  };
};


// ==========================================
// EXPORT
// ==========================================

module.exports = {
  generateRAGResponse,
};