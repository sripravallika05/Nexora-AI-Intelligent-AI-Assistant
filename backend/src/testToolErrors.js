const {
  executeTool,
} = require("./services/toolService");

console.log(
  "\n=========================================="
);

console.log(
  "5.8 TOOL ERRORS TEST"
);

console.log(
  "==========================================\n"
);


// ==========================================
// TEST 1 — DIVISION BY ZERO
// ==========================================

console.log(
  "TEST 1: Division by zero"
);

try {

  const result =
    executeTool(
      "calculator",
      {
        operation: "divide",
        a: 10,
        b: 0,
      }
    );

  console.log(
    "Result:",
    result
  );

} catch (error) {

  console.log(
    "Handled error:",
    error.message
  );
}


// ==========================================
// TEST 2 — UNKNOWN TOOL
// ==========================================

console.log(
  "\nTEST 2: Unknown tool"
);

try {

  const result =
    executeTool(
      "unknownTool",
      {
        value: 10,
      }
    );

  console.log(
    "Result:",
    result
  );

} catch (error) {

  console.log(
    "Handled error:",
    error.message
  );
}


// ==========================================
// TEST 3 — INVALID TEXT INPUT
// ==========================================

console.log(
  "\nTEST 3: Invalid text input"
);

try {

  const result =
    executeTool(
      "textLength",
      {
        text: 12345,
      }
    );

  console.log(
    "Result:",
    result
  );

} catch (error) {

  console.log(
    "Handled error:",
    error.message
  );
}


console.log(
  "\n=========================================="
);

console.log(
  "5.8 TOOL ERRORS TEST COMPLETED"
);

console.log(
  "==========================================\n"
);