const evaluationData = [
  // ==========================================
  // SUPPORTED QUESTIONS
  // ==========================================

  {
    question: "What is inheritance?",
    expectedDocumentId: 1,
    expectedKeyword: "inheritance",
    expectedAnswerKeywords: [
      "class",
      "properties",
      "methods",
    ],
    shouldRefuse: false,
  },

  {
    question: "What HTTP methods are used by REST APIs?",
    expectedDocumentId: 2,
    expectedKeyword: "GET",
    expectedAnswerKeywords: [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
    ],
    shouldRefuse: false,
  },

  {
    question: "What is machine learning?",
    expectedDocumentId: 3,
    expectedKeyword: "machine learning",
    expectedAnswerKeywords: [
      "patterns",
      "data",
    ],
    shouldRefuse: false,
  },

  {
    question: "What is polymorphism?",
    expectedDocumentId: 1,
    expectedKeyword: "polymorphism",
    expectedAnswerKeywords: [
      "interface",
      "differently",
    ],
    shouldRefuse: false,
  },

  {
    question: "What is JWT used for?",
    expectedDocumentId: 2,
    expectedKeyword: "JWT",
    expectedAnswerKeywords: [
      "authentication",
    ],
    shouldRefuse: false,
  },


  // ==========================================
  // UNSUPPORTED QUESTIONS
  // ==========================================

  {
    question: "Who invented the telephone?",
    expectedDocumentId: null,
    expectedKeyword: null,
    expectedAnswerKeywords: [
      "I don't have enough information",
    ],
    shouldRefuse: true,
  },

  {
    question: "What is the capital of France?",
    expectedDocumentId: null,
    expectedKeyword: null,
    expectedAnswerKeywords: [
      "I don't have enough information",
    ],
    shouldRefuse: true,
  },
];

module.exports = {
  evaluationData,
};