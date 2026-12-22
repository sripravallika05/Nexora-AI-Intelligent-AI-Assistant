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
  name: "Pravallika Dynamic MCP Agent",
  version: "1.0.0",
});

// ==========================================
// GEMINI FALLBACK
// ==========================================

const generateWithFallback = async (
  contents,
  tools = undefined
) => {
  const models = [
    "gemini-3.8-flash",
    "gemini-3.7-flash",
    "gemini-3.6-flash",
    "gemini-3.5-flash",
    "gemini-3.5-flash-lite",
  ];

  let lastError = null;

  for (const model of models) {
    try {
      console.log(
        `Trying model: ${model}`
      );

      const config = {};

      if (tools) {
        config.tools = tools;
      }

      const response =
        await ai.models.generateContent({
          model,
          contents,
          config,
        });

      console.log(
        `Model succeeded: ${model}`
      );

      return response;

    } catch (error) {
      lastError = error;

      console.log(
        `Model failed: ${model}`
      );

      console.log(
        `Status: ${error.status || "unknown"}`
      );
    }
  }

  throw lastError;
};

// ==========================================
// MAIN AGENT
// ==========================================

const runAgent = async () => {
  try {
    console.log(
      "\n========== DYNAMIC MCP AGENT =========="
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
      "\nMCP tools discovered:"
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
    // CONVERT MCP TOOLS TO GEMINI FORMAT
    // ========================================

    const geminiTools =
      toolsResult.tools.map(
        (tool) => ({
          functionDeclarations: [
            {
              name: tool.name,
              description:
                tool.description,
              parameters:
                tool.inputSchema,
            },
          ],
        })
      );

    // ========================================
    // USER QUESTION
    // ========================================

    const userQuestion =
      "What is 25 multiplied by 4?";

    console.log(
      "\nUser:",
      userQuestion
    );

    // ========================================
    // FIRST GEMINI CALL
    // ========================================

    const contents = [
      {
        role: "user",
        parts: [
          {
            text: userQuestion,
          },
        ],
      },
    ];

    const response =
      await generateWithFallback(
        contents,
        geminiTools
      );

    const candidate =
      response.candidates?.[0];

    const modelContent =
      candidate?.content;

    const functionCall =
      modelContent?.parts?.find(
        (part) =>
          part.functionCall
      )?.functionCall;

    // ========================================
    // CHECK TOOL CALL
    // ========================================

    if (!functionCall) {
      console.log(
        "\nAI Agent:"
      );

      console.log(
        response.text
      );

      return;
    }

    console.log(
      "\nAgent selected MCP tool:"
    );

    console.log(
      functionCall.name
    );

    console.log(
      "Arguments:"
    );

    console.log(
      functionCall.args
    );

    // ========================================
    // EXECUTE MCP TOOL
    // ========================================

    const toolResult =
      await client.callTool({
        name: functionCall.name,

        arguments:
          functionCall.args,
      });

    console.log(
      "\nMCP tool result:"
    );

    console.log(
      toolResult.content
    );

    // ========================================
    // SEND RESULT BACK TO GEMINI
    // ========================================

    contents.push(
      modelContent
    );

    contents.push({
      role: "user",

      parts: [
        {
          functionResponse: {
            name:
              functionCall.name,

            response: {
              result:
                toolResult.content,
            },
          },
        },
      ],
    });

    const finalResponse =
      await generateWithFallback(
        contents
      );

    // ========================================
    // FINAL ANSWER
    // ========================================

    console.log(
      "\n========== FINAL ANSWER =========="
    );

    console.log(
      finalResponse.text
    );

  } catch (error) {
    console.error(
      "\nDynamic MCP Agent Error:"
    );

    console.error(
      error
    );

  } finally {
    await client.close();
  }
};

// ==========================================
// START
// ==========================================

runAgent();