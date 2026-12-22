require("dotenv").config();

const {
  createDocumentEmbeddings,
} = require("./services/documentEmbeddingService");

const {
  generateEmbedding,
} = require("./services/embeddingService");

const {
  retrieveRelevantChunks,
} = require("./services/retrievalService");


const testMetadataFilter = async () => {

  try {

    console.log(
      "Preparing document embeddings..."
    );

    await createDocumentEmbeddings();


    const query =
      "What is inheritance?";


    console.log(
      "\nQuery:",
      query
    );


    const queryEmbedding =
      await generateEmbedding(
        query
      );


    console.log(
      "\nSearching ONLY document 1..."
    );


    const results =
      retrieveRelevantChunks(
        queryEmbedding,
        3,
        {
          documentId: 1,
        }
      );


    console.log(
      "\nFILTERED RESULTS:"
    );


    console.log(
      results.map(
        (result) => ({
          documentId:
            result.documentId,

          title:
            result.title,

          chunkIndex:
            result.chunkIndex,

          similarity:
            result.similarity,
        })
      )
    );


    console.log(
      "\nMetadata filter test completed."
    );


    process.exit(0);

  } catch (error) {

    console.error(
      "\nMETADATA FILTER TEST ERROR:",
      error
    );

    process.exit(1);
  }
};


testMetadataFilter();