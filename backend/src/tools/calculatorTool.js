const calculatorTool = (
  operation,
  a,
  b
) => {

  if (
    typeof a !== "number" ||
    typeof b !== "number"
  ) {
    throw new Error(
      "Calculator requires two numbers."
    );
  }

  switch (operation) {

    case "add":
      return a + b;

    case "subtract":
      return a - b;

    case "multiply":
      return a * b;

    case "divide":

      if (b === 0) {
        throw new Error(
          "Cannot divide by zero."
        );
      }

      return a / b;

    default:
      throw new Error(
        `Unsupported operation: ${operation}`
      );
  }
};

module.exports = {
  calculatorTool,
};