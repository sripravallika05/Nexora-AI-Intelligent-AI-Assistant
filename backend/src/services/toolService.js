const {
  calculatorTool,
} = require("../tools/calculatorTool");

const {
  textLengthTool,
} = require("../tools/textTool");


// ==========================================
// TOOL DEFINITIONS
// ==========================================

const toolDefinitions = [

  // ========================================
  // CALCULATOR TOOL
  // ========================================

  {
    name: "calculator",

    description:
      "Performs basic mathematical calculations.",

    parameters: {
      type: "object",

      properties: {

        operation: {
          type: "string",

          enum: [
            "add",
            "subtract",
            "multiply",
            "divide",
          ],

          description:
            "The mathematical operation to perform.",
        },

        a: {
          type: "number",

          description:
            "The first number.",
        },

        b: {
          type: "number",

          description:
            "The second number.",
        },

      },

      required: [
        "operation",
        "a",
        "b",
      ],
    },
  },


  // ========================================
  // TEXT LENGTH TOOL
  // ========================================

  {
    name: "textLength",

    description:
      "Counts the number of characters in a text string.",

    parameters: {
      type: "object",

      properties: {

        text: {
          type: "string",

          description:
            "The text whose character count should be calculated.",
        },

      },

      required: [
        "text",
      ],
    },
  },

];


// ==========================================
// ALLOWED TOOLS
// ==========================================

const allowedTools = new Set([
  "calculator",
  "textLength",
]);


// ==========================================
// TOOL EXECUTOR
// ==========================================

const executeTool = (
  toolName,
  args
) => {

  console.log(
    "\n========== TOOL SECURITY CHECK =========="
  );

  console.log(
    "Requested tool:",
    toolName
  );


  // ========================================
  // SECURITY CHECK
  // ========================================

  if (!allowedTools.has(toolName)) {

    throw new Error(
      `Tool "${toolName}" is not allowed.`
    );
  }


  console.log(
    "Tool allowed:",
    toolName
  );


  // ========================================
  // EXECUTE APPROVED TOOL
  // ========================================

  switch (toolName) {

    case "calculator":

      return calculatorTool(
        args.operation,
        args.a,
        args.b
      );


    case "textLength":

      return textLengthTool(
        args.text
      );


    default:

      throw new Error(
        `Unknown tool: ${toolName}`
      );
  }

};


module.exports = {
  toolDefinitions,
  executeTool,
};