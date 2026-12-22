require("dotenv").config();

const {
  GoogleGenAI,
} = require("@google/genai");

const {
  executeTool,
  toolDefinitions,
} = require("./services/toolService");


const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});


// ==========================================
// SIMULATED RETRIEVED RAG CONTEXT
// ==========================================

const retrievedContext = `
Nexora AI is an AI-powered full-stack application.

The application uses Node.js and Express.js for the backend.

The application supports Retrieval-Augmented Generation (RAG).

RAG retrieves relevant information from documents
before generating an AI response.

The application also supports tool calling.
`;


// ==========================================
// MAIN TEST
// ==========================================

const testToolWithRAG = async () => {

  try {

    console.log(
      "\n=========================================="
    );

    console.log(
      "5.10 TOOL CALLING + RAG TEST"
    );

    console.log(
      "==========================================\n"
    );


    // ========================================
    // USER QUESTION
    // ========================================

    const userMessage =
      "How many characters are in the  word   Nexora AI ?";


    console.log(
      "User:",
      userMessage
    );


    // ========================================
    // RAG CONTEXT
    // ========================================

    console.log(
      "\nRetrieved RAG Context:"
    );

    console.log(
      retrievedContext
    );


    // ========================================
    // PROMPT
    // ========================================

    const prompt = `
You are an AI assistant.

Use the retrieved context when it is relevant.

You also have access to tools.

If the user's question requires a tool,
select the appropriate tool.

Retrieved context:

${retrievedContext}

User question:

${userMessage}
`;


    // ========================================
    // GEMINI TOOL SELECTION
    // ========================================

    console.log(
      "\nSending request to Gemini..."
    );


    const response =
      await ai.models.generateContent({

        model:
          "gemini-3.6-flash",

        contents:
          prompt,

        config: {

          tools: [
            {
              functionDeclarations:
                toolDefinitions,
            },
          ],

        },

      });


    // ========================================
    // CHECK TOOL CALL
    // ========================================

    console.log(
      "\nGemini response received."
    );


    const functionCalls =
      response.functionCalls;


    if (
      !functionCalls ||
      functionCalls.length === 0
    ) {

      console.log(
        "\nGemini did not select a tool."
      );

      console.log(
        "Response:",
        response.text
      );

      return;
    }


    // ========================================
    // EXECUTE TOOL
    // ========================================

    const functionCall =
      functionCalls[0];


    console.log(
      "\n========== TOOL SELECTED =========="
    );

    console.log(
      "Tool:",
      functionCall.name
    );

    console.log(
      "Arguments:",
      functionCall.args
    );


    const toolResult =
      executeTool(
        functionCall.name,
        functionCall.args
      );


    console.log(
      "\n========== TOOL RESULT =========="
    );

    console.log(
      "Result:",
      toolResult
    );


    // ========================================
    // SEND TOOL RESULT BACK
    // ========================================

    const modelResponse =
      response.candidates[0].content;


    const functionResponse = {

      role: "user",

      parts: [

        {

          functionResponse: {

            name:
              functionCall.name,

            response: {

              result:
                toolResult,

            },

          },

        },

      ],

    };


    const finalResponse =
      await ai.models.generateContent({

        model:
          "gemini-3.6-flash",

        contents: [

          {
            role: "user",

            parts: [
              {
                text:
                  userMessage,
              },
            ],
          },

          modelResponse,

          functionResponse,

        ],

        config: {

          tools: [
            {
              functionDeclarations:
                toolDefinitions,
            },
          ],

        },

      });


    // ========================================
    // FINAL ANSWER
    // ========================================

    console.log(
      "\n========== FINAL ANSWER =========="
    );

    console.log(
      finalResponse.text
    );


    console.log(
      "\n=========================================="
    );

    console.log(
      "5.10 TOOL CALLING + RAG TEST COMPLETED"
    );

    console.log(
      "==========================================\n"
    );

  } catch (error) {

    console.error(
      "\n========== TOOL + RAG ERROR =========="
    );

    console.error(
      error
    );

    console.error(
      "Message:",
      error.message
    );

  }

};


testToolWithRAG();