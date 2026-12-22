const {
  executeTool,
} = require("./services/toolService");


// ==========================================
// 5.5 EXECUTE TOOL TEST
// ==========================================

console.log(
  "\n=========================================="
);

console.log(
  "5.5 TOOL EXECUTION TEST"
);

console.log(
  "==========================================\n"
);


// ==========================================
// SIMULATE GEMINI TOOL CALL
// ==========================================

const functionCall = {
  name: "calculator",

  args: {
    operation: "multiply",
    a: 25,
    b: 4,
  },
};


console.log(
  "Gemini selected tool:",
  functionCall.name
);

console.log(
  "Arguments:",
  functionCall.args
);


// ==========================================
// EXECUTE SELECTED TOOL
// ==========================================

try {

  const result =
    executeTool(
      functionCall.name,
      functionCall.args
    );


  console.log(
    "\n========== TOOL RESULT =========="
  );

  console.log(
    "Result:",
    result
  );

  console.log(
    "==================================\n"
  );


} catch (error) {

  console.error(
    "\n========== TOOL ERROR =========="
  );

  console.error(
    error.message
  );

  console.error(
    "================================\n"
  );

}