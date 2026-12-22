require("dotenv").config();

const {
  GoogleGenAI,
} = require("@google/genai");

const {
  toolDefinitions,
  executeTool,
} = require("./services/toolService");


// ==========================================
// GEMINI CLIENT
// ==========================================

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});


// ==========================================
// TOOL CALLING TEST
// ==========================================

const testToolCalling = async () => {

  try {

    console.log(
      "\n=========================================="
    );

    console.log(
      "5.6 TOOL CALLING TEST"
    );

    console.log(
      "==========================================\n"
    );


    // ======================================
    // STEP 1: USER QUESTION
    // ======================================

    const userMessage =
      "What is 25 multiplied by 4?";


    console.log(
      "User:",
      userMessage
    );


    // ======================================
    // STEP 2: GEMINI SELECTS TOOL
    // ======================================

    const response1 =
      await ai.models.generateContent({

        model: "gemini-3.8-flash",

        contents: userMessage,

        config: {

          tools: [
            {
              functionDeclarations:
                toolDefinitions,
            },
          ],

        },

      });


    console.log(
      "\nGemini selected:"
    );

    console.log(
      response1.functionCalls
    );


    // ======================================
    // STEP 3: CHECK FUNCTION CALL
    // ======================================

    if (
      !response1.functionCalls ||
      response1.functionCalls.length === 0
    ) {

      console.log(
        "\nGemini did not request a tool."
      );

      console.log(
        "Response:",
        response1.text
      );

      return;
    }


    const functionCall =
      response1.functionCalls[0];


    console.log(
      "\n========== FUNCTION CALL =========="
    );

    console.log(
      "Name:",
      functionCall.name
    );

    console.log(
      "Arguments:",
      functionCall.args
    );


    // ======================================
    // STEP 4: EXECUTE TOOL
    // ======================================

    const toolResult =
      executeTool(
        functionCall.name,
        functionCall.args
      );


    console.log(
      "\n========== TOOL EXECUTED =========="
    );

    console.log(
      "Tool result:",
      toolResult
    );


    // ======================================
    // STEP 5: PRESERVE GEMINI'S ORIGINAL
    // MODEL RESPONSE
    // ======================================

    const modelResponse =
      response1.candidates[0].content;


    console.log(
      "\nPreserving original Gemini response."
    );


    // ======================================
    // STEP 6: CREATE FUNCTION RESPONSE
    // ======================================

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


    // ======================================
    // STEP 7: SEND RESULT BACK TO GEMINI
    // ======================================

    const response2 =
      await ai.models.generateContent({

        model: "gemini-3.8-flash",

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

          // IMPORTANT:
          // Keep Gemini's ORIGINAL model response.
          // This preserves thoughtSignature.

          modelResponse,

          // Tool result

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


    // ======================================
    // STEP 8: FINAL ANSWER
    // ======================================

    console.log(
      "\n=========================================="
    );

    console.log(
      "FINAL GEMINI ANSWER:"
    );

    console.log(
      response2.text
    );

    console.log(
      "==========================================\n"
    );


  } catch (error) {

    console.error(
      "\n========== TOOL CALLING ERROR =========="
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


// ==========================================
// START
// ==========================================

testToolCalling();