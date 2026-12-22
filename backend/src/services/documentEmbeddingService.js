const {
  generateEmbedding,
} = require("./embeddingService");

const {
  documents,
} = require("../data/documents");

const {
  documentEmbeddings,
} = require("../data/documentEmbeddings");

const {
  chunkText,
} = require("../utils/chunking");

const createDocumentEmbeddings = async () => {
  console.log(
    "Creating document chunk embeddings..."
  );

  // Clear old embeddings before creating new ones
  documentEmbeddings.length = 0;

  for (const document of documents) {
    console.log(
      `Processing document ${document.id} - ${document.title}...`
    );

    // Split the document into smaller chunks
    const chunks = chunkText(
      document.text
    );

    console.log(
      `Document ${document.id} created ${chunks.length} chunk(s).`
    );

    for (
      let i = 0;
      i < chunks.length;
      i++
    ) {
      const chunk = chunks[i];

      console.log(
        `Generating embedding for document ${document.id}, chunk ${i + 1}...`
      );

      const embedding =
        await generateEmbedding(chunk);

      // Store chunk + metadata + embedding
      const chunkData = {
        id: `${document.id}-${i + 1}`,
        documentId: document.id,
        title: document.title,
        chunkIndex: i,
        text: chunk,
        embedding,
      };

      documentEmbeddings.push(
        chunkData
      );

      // Temporary log for verification
      console.log(
        "CHUNK CREATED:",
        {
          id: chunkData.id,
          documentId:
            chunkData.documentId,
          title: chunkData.title,
          chunkIndex:
            chunkData.chunkIndex,
          text: chunkData.text,
        }
      );
    }
  }

  console.log(
    "Document chunk embeddings created successfully."
  );

  console.log(
    `Total chunks created: ${documentEmbeddings.length}`
  );

  return documentEmbeddings;
};

module.exports = {
  createDocumentEmbeddings,
};