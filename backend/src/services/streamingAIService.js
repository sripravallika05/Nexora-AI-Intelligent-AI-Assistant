const {
  GoogleGenAI,
} = require("@google/genai");

require("dotenv").config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const models = [
  "gemini-3.8-flash",
  "gemini-3.7-flash",
  "gemini-3.6-flash",
  "gemini-3.5-flash",
];

const delay = (ms) =>
  new Promise((resolve) =>
    setTimeout(resolve, ms)
  );

const generateStreamingResponse = async (
  message
) => {
  let lastError = null;

  for (
    let attempt = 0;
    attempt < models.length;
    attempt++
  ) {
    const model = models[attempt];

    try {
      console.log(
        `Streaming AI attempt ${attempt + 1}: ${model}`
      );

      const response =
        await ai.models.generateContentStream({
          model,

          contents: [
            {
              role: "user",

              parts: [
                {
                  text: message,
                },
              ],
            },
          ],
        });

      console.log(
        `Streaming AI connected using ${model}`
      );

      return response;
    } catch (error) {
      lastError = error;

      console.error(
        `Streaming model failed: ${model}`
      );

      console.error(
        error.message
      );

      if (
        attempt <
        models.length - 1
      ) {
        console.log(
          "Trying fallback model..."
        );

        await delay(1000);
      }
    }
  }

  throw new Error(
    `All streaming AI models failed. Last error: ${
      lastError?.message || "Unknown error"
    }`
  );
};

module.exports = {
  generateStreamingResponse,
};