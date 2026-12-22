const {
  generateEmbedding,
} = require("./embeddingService");

const {
  retrieveRelevantChunks,
} = require("./retrievalService");

const {
  evaluationData,
} = require("../data/ragEvaluationData");


// ==========================================
// RETRIEVAL EVALUATION
// ==========================================

const evaluateRetrieval = async () => {
  console.log(
    "\n========== RAG RETRIEVAL EVALUATION ==========\n"
  );

  // Only supported questions are used
  // for retrieval accuracy.
  const supportedTests =
    evaluationData.filter(
      (testCase) => !testCase.shouldRefuse
    );

  let correct = 0;

  for (const testCase of supportedTests) {
    console.log(
      `Question: ${testCase.question}`
    );

    try {
      // Generate embedding for the question
      const queryEmbedding =
        await generateEmbedding(
          testCase.question
        );

      // Retrieve top 3 relevant chunks
      const results =
        retrieveRelevantChunks(
          queryEmbedding,
          3
        );

      // Check whether the expected document
      // and keyword were retrieved
      const isCorrect =
        results.some(
          (result) =>
            Number(result.documentId) ===
              Number(
                testCase.expectedDocumentId
              ) &&
            result.text
              .toLowerCase()
              .includes(
                testCase.expectedKeyword.toLowerCase()
              )
        );

      if (isCorrect) {
        correct++;

        console.log("Result: PASS");
      } else {
        console.log("Result: FAIL");
      }

      console.log(
        "Retrieved chunks:"
      );

      console.log(
        results.map((result) => ({
          documentId:
            result.documentId,
          title:
            result.title,
          chunkIndex:
            result.chunkIndex,
          similarity:
            result.similarity,
        }))
      );

      console.log(
        "-----------------------------------"
      );

    } catch (error) {
      console.error(
        "Evaluation error:",
        error.message
      );

      console.log("Result: FAIL");

      console.log(
        "-----------------------------------"
      );
    }
  }

  const total =
    supportedTests.length;

  const accuracy =
    total === 0
      ? 0
      : (correct / total) * 100;

  console.log(
    `Correct: ${correct}/${total}`
  );

  console.log(
    `Retrieval Accuracy: ${accuracy.toFixed(2)}%`
  );

  console.log(
    "\n==============================================\n"
  );

  return {
    correct,
    total,
    accuracy,
  };
};


// ==========================================
// GENERATION EVALUATION
// ==========================================

const evaluateGeneration = async () => {
  console.log(
    "\n========== RAG GENERATION EVALUATION ==========\n"
  );

  // Import RAG service here to avoid
  // unnecessary circular loading issues
  const {
    generateRAGResponse,
  } = require("./ragService");

  let correct = 0;

  for (const testCase of evaluationData) {
    console.log(
      `Question: ${testCase.question}`
    );

    try {
      // Generate the RAG answer
      const result =
        await generateRAGResponse(
          testCase.question
        );

      const answer =
        typeof result.answer === "string"
          ? result.answer.toLowerCase()
          : "";

      let isCorrect = false;
      let matchedKeywords = [];

      // ==========================================
      // UNSUPPORTED QUESTION
      // ==========================================

      if (testCase.shouldRefuse) {

        matchedKeywords =
          testCase.expectedAnswerKeywords.filter(
            (keyword) =>
              answer.includes(
                keyword.toLowerCase()
              )
          );

        isCorrect =
          matchedKeywords.length > 0;

      }

      // ==========================================
      // SUPPORTED QUESTION
      // ==========================================

      else {

        matchedKeywords =
          testCase.expectedAnswerKeywords.filter(
            (keyword) =>
              answer.includes(
                keyword.toLowerCase()
              )
          );

        isCorrect =
          matchedKeywords.length > 0;
      }

      if (isCorrect) {
        correct++;

        console.log("Result: PASS");
      } else {
        console.log("Result: FAIL");
      }

      console.log(
        "Answer:",
        result.answer
      );

      console.log(
        "Matched keywords:",
        matchedKeywords
      );

      console.log(
        "-----------------------------------"
      );

    } catch (error) {
      console.error(
        "Generation evaluation error:",
        error.message
      );

      console.log("Result: FAIL");

      console.log(
        "-----------------------------------"
      );
    }
  }

  const total =
    evaluationData.length;

  const accuracy =
    total === 0
      ? 0
      : (correct / total) * 100;

  console.log(
    `Correct: ${correct}/${total}`
  );

  console.log(
    `Generation Accuracy: ${accuracy.toFixed(2)}%`
  );

  console.log(
    "\n==============================================\n"
  );

  return {
    correct,
    total,
    accuracy,
  };
};


// ==========================================
// EXPORT FUNCTIONS
// ==========================================

module.exports = {
  evaluateRetrieval,
  evaluateGeneration,
};