const {
  Client,
} = require("@modelcontextprotocol/sdk/client/index.js");

const {
  StdioClientTransport,
} = require("@modelcontextprotocol/sdk/client/stdio.js");

// ==========================================
// CREATE MCP CLIENT
// ==========================================

const client = new Client({
  name: "Pravallika AI Client",
  version: "1.0.0",
});

// ==========================================
// RUN CLIENT
// ==========================================

const runClient = async () => {
  try {
    console.log(
      "\n========== MCP CLIENT =========="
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
    // DISCOVER TOOLS
    // ========================================

    console.log(
      "\n========== AVAILABLE TOOLS =========="
    );

    const toolsResult =
      await client.listTools();

    for (
      const tool of toolsResult.tools
    ) {
      console.log(
        "Tool:",
        tool.name
      );

      console.log(
        "Description:",
        tool.description
      );

      console.log(
        "Schema:",
        tool.inputSchema
      );

      console.log(
        "----------------------------------"
      );
    }

    // ========================================
    // CALL CALCULATOR TOOL
    // ========================================

    console.log(
      "\n========== CALLING CALCULATOR =========="
    );

    const calculatorResult =
      await client.callTool({
        name: "calculator",

        arguments: {
          operation:
            "multiply",

          a: 25,

          b: 4,
        },
      });

    console.log(
      "Calculator result:"
    );

    console.log(
      calculatorResult.content
    );

    // ========================================
    // DISCOVER RESOURCES
    // ========================================

    console.log(
      "\n========== AVAILABLE RESOURCES =========="
    );

    const resourcesResult =
      await client.listResources();

    for (
      const resource of
        resourcesResult.resources
    ) {
      console.log(
        "Resource:",
        resource.name
      );

      console.log(
        "URI:",
        resource.uri
      );

      console.log(
        "Description:",
        resource.description
      );

      console.log(
        "----------------------------------"
      );
    }

    // ========================================
    // READ PROJECT INFO RESOURCE
    // ========================================

    console.log(
      "\n========== READING PROJECT RESOURCE =========="
    );

    const projectResult =
      await client.readResource({
        uri: "project://info",
      });

    console.log(
      "Project resource content:"
    );

    console.log(
      projectResult.contents
    );

    // ========================================
    // READ RAG RESOURCE
    // ========================================

    console.log(
      "\n========== READING RAG RESOURCE =========="
    );

    const ragResult =
      await client.readResource({
        uri: "rag://knowledge",
      });

    console.log(
      "RAG resource content:"
    );

    console.log(
      ragResult.contents
    );

    console.log(
      "\n========== MCP TEST COMPLETE =========="
    );

  } catch (error) {
    console.error(
      "\nMCP Client Error:"
    );

    console.error(
      error
    );

  } finally {
    await client.close();
  }
};

// ==========================================
// START CLIENT
// ==========================================

runClient();