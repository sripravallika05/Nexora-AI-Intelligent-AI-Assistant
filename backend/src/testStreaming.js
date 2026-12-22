const {
  generateStreamingResponse,
} = require("./services/streamingAIService");

const testStreaming = async () => {
  try {
    console.log(
      "\n========== STREAMING AI ==========\n"
    );

    const stream =
      await generateStreamingResponse(
        "Explain RAG in simple words."
      );

    process.stdout.write(
      "AI: "
    );

    for await (
      const chunk of stream
    ) {
      const text =
        chunk.text;

      if (text) {
        process.stdout.write(
          text
        );
      }
    }

    console.log(
      "\n\n========== COMPLETE =========="
    );

  } catch (error) {
    console.error(
      "\nStreaming Error:"
    );

    console.error(
      error
    );
  }
};

testStreaming();