const {
  executeTool,
} = require("./services/toolService");

const result =
  executeTool(
    "calculator",
    {
      operation: "multiply",
      a: 25,
      b: 4,
    }
  );

console.log(
  "\nTool result:",
  result
);