const {
  Client,
} = require("@modelcontextprotocol/sdk/client/index.js");

const {
  StdioClientTransport,
} = require("@modelcontextprotocol/sdk/client/stdio.js");

const client = new Client({
  name: "Pravallika AI Agent",
  version: "1.0.0",
});

const run = async () => {
  try {
    console.log(
      "\n========== MCP AGENT =========="
    );

    // Connect to MCP server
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

    // Discover tools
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

    // Agent decides to use calculator
    console.log(
      "\nAgent is calling calculator..."
    );

    const result =
      await client.callTool({
        name: "calculator",
        arguments: {
          operation: "multiply",
          a: 25,
          b: 4,
        },
      });

    console.log(
      "\nAgent received result:"
    );

    console.log(
      result.content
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

run();
