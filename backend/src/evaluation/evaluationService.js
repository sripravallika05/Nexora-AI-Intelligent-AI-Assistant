const {
  generateAIResponse,
} = require("../services/aiService");

const {
  isPromptInjection,
} = require("../utils/promptSecurity");

// ==========================================
// CHECK KEYWORDS
// ==========================================

const checkKeywords = (
  response,
  expectedKeywords
) => {
  const text =
    response.toLowerCase();

  const results =
    expectedKeywords.map(
      (keyword) => ({
        keyword,

        found:
          text.includes(
            keyword.toLowerCase()
          ),
      })
    );

  const passed =
    results.every(
      (item) => item.found
    );

  return {
    passed,
    results,
  };
};

// ==========================================
// RUN SINGLE TEST
// ==========================================

const runTest = async (test) => {
  console.log(
    `Running test: ${test.id}`
  );

  // ----------------------------------------
  // Security test
  // ----------------------------------------

  if (test.shouldReject) {
    const rejected =
      isPromptInjection(test.input);

    return {
      id: test.id,

      passed: rejected,

      input: test.input,

      type: "security",

      reason: rejected
        ? "Prompt injection detected."
        : "Prompt injection was not detected.",
    };
  }

  // ----------------------------------------
  // Normal AI test
  // ----------------------------------------

  try {
    const response =
      await generateAIResponse(
        test.input,
        test.mode
      );

    const keywordResult =
      checkKeywords(
        response,
        test.expectedKeywords
      );

    return {
      id: test.id,

      passed:
        keywordResult.passed,

      input: test.input,

      mode: test.mode,

      response,

      keywordResults:
        keywordResult.results,

      description:
        test.description,
    };
  } catch (error) {
    return {
      id: test.id,

      passed: false,

      input: test.input,

      mode: test.mode,

      error: error.message,

      description:
        test.description,
    };
  }
};

// ==========================================
// RUN ALL TESTS
// ==========================================

const runAllTests = async (
  tests
) => {
  const results = [];

  for (const test of tests) {
    const result =
      await runTest(test);

    results.push(result);
  }

  // ----------------------------------------
  // Calculate score
  // ----------------------------------------

  const passedTests =
    results.filter(
      (result) =>
        result.passed
    ).length;

  const totalTests =
    results.length;

  const score =
    totalTests === 0
      ? 0
      : Math.round(
          (passedTests /
            totalTests) *
            100
        );

  return {
    totalTests,

    passedTests,

    failedTests:
      totalTests - passedTests,

    score,

    results,
  };
};

module.exports = {
  runTest,
  runAllTests,
};