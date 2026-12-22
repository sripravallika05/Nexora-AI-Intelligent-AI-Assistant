const {
  generateEmbedding,
} = require("./embeddingService");

const {
  cosineSimilarity,
} = require("../utils/similarity");

const {
  documents,
} = require("../data/documents");

const semanticSearch = async (query) => {
  // Generate embedding for the user's query
  const queryEmbedding =
    await generateEmbedding(query);

  const results = [];

  // Compare query with every document
  for (const document of documents) {
    // Generate embedding for the document
    const documentEmbedding =
      await generateEmbedding(
        document.text
      );

    // Calculate similarity
    const similarity =
      cosineSimilarity(
        queryEmbedding,
        documentEmbedding
      );

    results.push({
      id: document.id,
      text: document.text,
      similarity,
    });
  }

  // Sort highest similarity first
  results.sort(
    (a, b) =>
      b.similarity - a.similarity
  );

  return results;
};

module.exports = {
  semanticSearch,
};