const app = require("./app");

const {
  createDocumentEmbeddings,
} = require("./services/documentEmbeddingService");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Start Express server first
    app.listen(PORT, () => {
      console.log(
        `Server running on http://localhost:${PORT}`
      );
    });

    // Initialize embeddings separately
    try {
      console.log(
        "Creating document chunk embeddings..."
      );

      await createDocumentEmbeddings();

      console.log(
        "Document embeddings created successfully."
      );
    } catch (embeddingError) {
      console.error(
        "Embedding initialization failed:"
      );

      console.error(
        embeddingError.message
      );

      console.log(
        "Server is still running without refreshing embeddings."
      );
    }

  } catch (error) {
    console.error(
      "SERVER START ERROR:",
      error
    );
  }
};

startServer();