const {
  calculatorTool,
} = require("./tools/calculatorTool");


// ==========================================
// TEST CALCULATOR TOOL
// ==========================================

console.log(
  "\n========== CALCULATOR TOOL TEST ==========\n"
);


// Addition
const addition =
  calculatorTool(
    "add",
    10,
    5
  );

console.log(
  "Addition:",
  addition
);


// Subtraction
const subtraction =
  calculatorTool(
    "subtract",
    10,
    5
  );

console.log(
  "Subtraction:",
  subtraction
);


// Multiplication
const multiplication =
  calculatorTool(
    "multiply",
    10,
    5
  );

console.log(
  "Multiplication:",
  multiplication
);


// Division
const division =
  calculatorTool(
    "divide",
    10,
    5
  );

console.log(
  "Division:",
  division
);


console.log(
  "\n==========================================\n"
);