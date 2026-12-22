const {
  GoogleGenAI,
} = require("@google/genai");

const {
  Client,
} = require("@modelcontextprotocol/sdk/client/index.js");

const {
  StdioClientTransport,
} = require("@modelcontextprotocol/sdk/client/stdio.js");

require("dotenv").config();

// ==========================================
// GEMINI
// ==========================================

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// ==========================================
// MCP CLIENT
// ==========================================

const client = new Client({
  name: "Pravallika Final MCP Agent",
  version: "1.0.0",
});

// ==========================================
// START AGENT
// ==========================================

const runAgent = async () => {
  try {
    console.log(
      "\n========== FINAL MCP AGENT =========="
    );

    // ========================================
    // CONNECT TO MCP SERVER
    // ========================================

    const transport =
      new StdioClientTransport({
        command: process.execPath,
        args: [
          "mcp/server.js",
        ],
      });

    await client.connect(
      transport
    );

    console.log(
      "Connected to MCP server."
    );

    // ========================================
    // DISCOVER MCP TOOLS
    // ========================================

    const toolsResult =
      await client.listTools();

    console.log(
      "\nAvailable MCP tools:"
    );

    for (
      const tool of toolsResult.tools
    ) {
      console.log(
        "-",
        tool.name
      );
    }

    // ========================================
    // DISCOVER MCP RESOURCES
    // ========================================

    const resourcesResult =
      await client.listResources();

    console.log(
      "\nAvailable MCP resources:"
    );

    for (
      const resource of
        resourcesResult.resources
    ) {
      console.log(
        "-",
        resource.name
      );
    }

    // ========================================
    // READ RAG RESOURCE
    // ========================================

    const ragResult =
      await client.readResource({
        uri: "rag://knowledge",
      });

    const ragContext =
      ragResult.contents
        .map(
          (item) => item.text
        )
        .join("\n");

    console.log(
      "\nRAG context received:"
    );

    console.log(
      ragContext
    );

    // ========================================
    // USER QUESTION
    // ========================================

    const userQuestion =
      "What is RAG?";

    console.log(
      "\nUser:",
      userQuestion
    );

    // ========================================
    // GEMINI
    // ========================================

    const response =
      await ai.models.generateContent({
        model:
          "gemini-3.6-flash",

        contents: [
          {
            role: "user",

            parts: [
              {
                text:
                  `Answer the user's question using the MCP resource context below.

MCP RESOURCE CONTEXT:
${ragContext}

USER QUESTION:
${userQuestion}`,
              },
            ],
          },
        ],
      });

    console.log(
      "\nAI Agent:"
    );

    console.log(
      response.text
    );

    console.log(
      "\n========== FINAL MCP AGENT COMPLETE =========="
    );

  } catch (error) {
    console.error(
      "\nMCP Agent Error:"
    );

    console.error(
      error
    );

  } finally {
    await client.close();
  }
};

runAgent();