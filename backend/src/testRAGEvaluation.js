require("dotenv").config();

const {
  createDocumentEmbeddings,
} = require("./services/documentEmbeddingService");

const {
  evaluateRetrieval,
  evaluateGeneration,
} = require("./services/ragEvaluationService");

const runEvaluation = async () => {
  try {
    // ==========================================
    // STEP 1: Prepare document embeddings
    // ==========================================

    console.log(
      "Preparing document embeddings..."
    );

    await createDocumentEmbeddings();

    // ==========================================
    // STEP 2: Evaluate retrieval
    // ==========================================

    console.log(
      "\nStarting retrieval evaluation..."
    );

    await evaluateRetrieval();

    // ==========================================
    // STEP 3: Evaluate generation
    // ==========================================

    console.log(
      "\nStarting generation evaluation..."
    );

    await evaluateGeneration();

    // ==========================================
    // Evaluation completed
    // ==========================================

    console.log(
      "\nRAG evaluation completed successfully."
    );

    process.exit(0);

  } catch (error) {
    console.error(
      "\nRAG EVALUATION ERROR:",
      error
    );

    process.exit(1);
  }
};

runEvaluation();