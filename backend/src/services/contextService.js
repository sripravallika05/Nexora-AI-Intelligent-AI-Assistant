const buildRetrievedContext = (retrievedChunks) => {
  if (
    !Array.isArray(retrievedChunks) ||
    retrievedChunks.length === 0
  ) {
    return "";
  }

  const context = retrievedChunks
    .map((chunk, index) => {
      return `SOURCE ${index + 1}
Title: ${chunk.title}
Document ID: ${chunk.documentId}
Chunk Index: ${chunk.chunkIndex}

Content:
${chunk.text}`;
    })
    .join("\n\n");

  return context;
};

const buildGroundingPrompt = (retrievedContext) => {
  return `
You are a grounded AI assistant.

Your task is to answer the user's question using ONLY the information
provided in the retrieved documents below.

GROUNDING RULES:

1. Use only the retrieved documents as your source of truth.
2. Do not use your own general knowledge.
3. Do not invent facts.
4. Do not assume information that is not explicitly present.
5. If the documents do not contain enough information to answer the question,
   say exactly:
"I don't have enough information in the provided documents."
6. If the question contains multiple parts, answer only the parts supported
   by the retrieved documents.
7. Keep the answer clear and concise.

RETRIEVED DOCUMENTS:

${retrievedContext}
`;
};

module.exports = {
  buildRetrievedContext,
  buildGroundingPrompt,
};