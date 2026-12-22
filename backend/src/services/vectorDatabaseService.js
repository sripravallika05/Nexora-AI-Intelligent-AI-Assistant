const { ChromaClient } = require("chromadb");

const client = new ChromaClient({
  path: "http://localhost:8000",
});

let collection;

const getCollection = async () => {
  if (!collection) {
    console.log(
      "Connecting to ChromaDB..."
    );

    collection =
      await client.getOrCreateCollection({
        name: "ai_chat_documents",
        embeddingFunction: null,
      });

    console.log(
      "ChromaDB collection connected."
    );
  }

  return collection;
};

const addDocumentsToVectorDB = async (
  documentEmbeddings
) => {
  const collection =
    await getCollection();

  const ids =
    documentEmbeddings.map(
      (document) =>
        String(document.id)
    );

  const documents =
    documentEmbeddings.map(
      (document) =>
        document.text
    );

  const embeddings =
    documentEmbeddings.map(
      (document) =>
        document.embedding
    );

  const metadatas =
    documentEmbeddings.map(
      (document) => ({
        documentId: String(
          document.documentId
        ),
        title: document.title,
        chunkIndex: document.chunkIndex,
      })
    );

  await collection.upsert({
    ids,
    documents,
    embeddings,
    metadatas,
  });

  console.log(
    "Documents added to ChromaDB successfully."
  );

  console.log(
    `Total vectors stored: ${ids.length}`
  );
};

const verifyVectorDB = async () => {
  const collection =
    await getCollection();

  const count =
    await collection.count();

  console.log(
    `Vectors currently stored in ChromaDB: ${count}`
  );

  return count;
};

const searchVectorDB = async (
  queryEmbedding,
  topK = 3
) => {
  const collection =
    await getCollection();

  const results =
    await collection.query({
      queryEmbeddings: [
        queryEmbedding,
      ],
      nResults: topK,
    });

  console.log(
    "VECTOR SEARCH COMPLETED."
  );

  return results;
};

module.exports = {
  getCollection,
  addDocumentsToVectorDB,
  verifyVectorDB,
  searchVectorDB,
};