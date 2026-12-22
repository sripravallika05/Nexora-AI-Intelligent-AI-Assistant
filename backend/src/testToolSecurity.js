const {
  executeTool,
} = require("./services/toolService");


console.log(
  "\n=========================================="
);

console.log(
  "5.9 TOOL SECURITY TEST"
);

console.log(
  "==========================================\n"
);


// ==========================================
// TEST 1 — ALLOWED TOOL
// ==========================================

console.log(
  "TEST 1: Allowed calculator tool"
);

try {

  const result =
    executeTool(
      "calculator",
      {
        operation: "add",
        a: 10,
        b: 20,
      }
    );

  console.log(
    "Result:",
    result
  );

} catch (error) {

  console.log(
    "Error:",
    error.message
  );
}


// ==========================================
// TEST 2 — ALLOWED TOOL
// ==========================================

console.log(
  "\nTEST 2: Allowed textLength tool"
);

try {

  const result =
    executeTool(
      "textLength",
      {
        text: "hello",
      }
    );

  console.log(
    "Result:",
    result
  );

} catch (error) {

  console.log(
    "Error:",
    error.message
  );
}


// ==========================================
// TEST 3 — BLOCKED TOOL
// ==========================================

console.log(
  "\nTEST 3: Unauthorized tool"
);

try {

  const result =
    executeTool(
      "deleteDatabase",
      {}
    );

  console.log(
    "Result:",
    result
  );

} catch (error) {

  console.log(
    "SECURITY BLOCK:",
    error.message
  );
}


console.log(
  "\n=========================================="
);

console.log(
  "5.9 TOOL SECURITY TEST COMPLETED"
);

console.log(
  "==========================================\n"
);