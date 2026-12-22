const {
  cosineSimilarity,
} = require("../utils/similarity");

const {
  documentEmbeddings,
} = require("../data/documentEmbeddings");


// ==========================================
// RETRIEVAL CONFIGURATION
// ==========================================

const SIMILARITY_THRESHOLD = 0.60;

const DEFAULT_TOP_K = 3;

const MAX_TOP_K = 5;


// ==========================================
// RETRIEVE RELEVANT CHUNKS
// ==========================================

const retrieveRelevantChunks = (
  queryEmbedding,
  topK = DEFAULT_TOP_K,
  filters = {}
) => {

  // ==========================================
  // Validate query embedding
  // ==========================================

  if (!Array.isArray(queryEmbedding)) {
    throw new Error(
      "Query embedding must be an array"
    );
  }


  // ==========================================
  // Validate document embeddings
  // ==========================================

  if (
    !Array.isArray(documentEmbeddings) ||
    documentEmbeddings.length === 0
  ) {
    console.log(
      "No document embeddings available."
    );

    return [];
  }


  console.log(
    "\nStarting retrieval..."
  );


  // ==========================================
  // Normalize topK
  // ==========================================

  const requestedTopK =
    Number(topK);

  const finalTopK =
    Math.min(
      Math.max(
        Number.isInteger(requestedTopK)
          ? requestedTopK
          : DEFAULT_TOP_K,
        1
      ),
      MAX_TOP_K
    );


  console.log(
    "Retrieval configuration:",
    {
      topK: finalTopK,
      similarityThreshold:
        SIMILARITY_THRESHOLD,
      filters,
    }
  );


  // ==========================================
  // METADATA FILTERING
  // ==========================================

  let filteredDocuments =
    documentEmbeddings;


  // Filter by documentId

  if (
    filters.documentId !== undefined &&
    filters.documentId !== null
  ) {

    filteredDocuments =
      filteredDocuments.filter(
        (document) =>
          Number(
            document.documentId
          ) ===
          Number(
            filters.documentId
          )
      );
  }


  // Filter by title

  if (
    filters.title !== undefined &&
    filters.title !== null
  ) {

    filteredDocuments =
      filteredDocuments.filter(
        (document) =>
          document.title
            .toLowerCase() ===
          String(
            filters.title
          ).toLowerCase()
      );
  }


  console.log(
    `Documents after metadata filtering: ${filteredDocuments.length}`
  );


  // ==========================================
  // No documents after filtering
  // ==========================================

  if (
    filteredDocuments.length === 0
  ) {

    console.log(
      "No documents matched the provided filters."
    );

    return [];
  }


  // ==========================================
  // Calculate similarity
  // ==========================================

  const results =
    filteredDocuments.map(
      (document) => {

        const similarity =
          cosineSimilarity(
            queryEmbedding,
            document.embedding
          );

        return {
          id:
            document.id,

          documentId:
            document.documentId,

          title:
            document.title,

          chunkIndex:
            document.chunkIndex,

          text:
            document.text,

          similarity,
        };
      }
    );


  // ==========================================
  // Sort by similarity
  // ==========================================

  results.sort(
    (a, b) =>
      b.similarity -
      a.similarity
  );


  // ==========================================
  // Apply similarity threshold
  // ==========================================

  const relevantResults =
    results.filter(
      (result) =>
        result.similarity >=
        SIMILARITY_THRESHOLD
    );


  // ==========================================
  // Apply top-K
  // ==========================================

  const topResults =
    relevantResults.slice(
      0,
      finalTopK
    );


  // ==========================================
  // Log final results
  // ==========================================

  console.log(
    "\nFINAL RETRIEVED CHUNKS:"
  );

  console.log(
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
      })
    )
  );


  console.log(
    `Retrieved ${topResults.length} relevant chunk(s).`
  );


  return topResults;
};


// ==========================================
// EXPORT
// ==========================================

module.exports = {
  retrieveRelevantChunks,
};