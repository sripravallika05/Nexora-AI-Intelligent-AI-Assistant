const {
  McpServer,
} = require("@modelcontextprotocol/sdk/server/mcp.js");

const {
  StdioServerTransport,
} = require("@modelcontextprotocol/sdk/server/stdio.js");

const {
  z,
} = require("zod");

// ==========================================
// CREATE MCP SERVER
// ==========================================

const server = new McpServer({
  name: "Pravallika AI MCP Server",
  version: "1.0.0",
});

// ==========================================
// MCP SECURITY
// ==========================================

// Only these tools are allowed to execute
const allowedTools = new Set([
  "calculator",
]);

// ==========================================
// MCP TOOL: CALCULATOR
// ==========================================

server.tool(
  "calculator",
  "Performs basic mathematical calculations.",
  {
    operation: z.enum([
      "add",
      "subtract",
      "multiply",
      "divide",
    ]),

    a: z.number(),

    b: z.number(),
  },

  async ({
    operation,
    a,
    b,
  }) => {

    // Security check
    if (!allowedTools.has("calculator")) {
      throw new Error(
        "Tool is not allowed."
      );
    }

    let result;

    switch (operation) {
      case "add":
        result = a + b;
        break;

      case "subtract":
        result = a - b;
        break;

      case "multiply":
        result = a * b;
        break;

      case "divide":
        if (b === 0) {
          throw new Error(
            "Cannot divide by zero."
          );
        }

        result = a / b;
        break;

      default:
        throw new Error(
          "Unsupported operation."
        );
    }

    return {
      content: [
        {
          type: "text",
          text: String(result),
        },
      ],
    };
  }
);

// ==========================================
// MCP RESOURCE: PROJECT INFORMATION
// ==========================================

server.registerResource(
  "projectInfo",
  "project://info",
  {
    title:
      "AI Assistant Project Information",

    description:
      "Information about the AI assistant project.",

    mimeType: "text/plain",
  },

  async (uri) => {
    return {
      contents: [
        {
          uri: uri.href,

          text:
            "This is an AI Full Stack Assistant project built with Node.js, Express, Gemini, RAG, Tool Calling, AI Agents, and MCP.",
        },
      ],
    };
  }
);

// ==========================================
// MCP RESOURCE: RAG KNOWLEDGE
// ==========================================

server.registerResource(
  "ragKnowledge",
  "rag://knowledge",
  {
    title: "RAG Knowledge",

    description:
      "Knowledge retrieved from the AI assistant RAG system.",

    mimeType: "text/plain",
  },

  async (uri) => {
    return {
      contents: [
        {
          uri: uri.href,

          text:
            "RAG is Retrieval-Augmented Generation. It retrieves relevant information from a knowledge source and provides that context to an AI model before generating an answer.",
        },
      ],
    };
  }
);

// ==========================================
// START MCP SERVER
// ==========================================

const startServer = async () => {
  try {
    const transport =
      new StdioServerTransport();

    await server.connect(
      transport
    );
  } catch (error) {
    console.error(
      "MCP Server Error:",
      error
    );
  }
};

startServer();