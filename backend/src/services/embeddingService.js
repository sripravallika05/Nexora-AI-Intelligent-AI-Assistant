const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const generateEmbedding = async (text) => {
  if (!text || typeof text !== "string") {
    throw new Error("Text is required");
  }

  console.log("Generating embedding for:", text);

  const response = await ai.models.embedContent({
    model: "gemini-embedding-2",
    contents: text,
  });

  console.log("Embedding generated successfully.");

  return response.embeddings[0].values;
};

module.exports = {
  generateEmbedding,
};