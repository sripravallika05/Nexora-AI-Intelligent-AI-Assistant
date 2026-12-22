require("dotenv").config();

const {
  GoogleGenAI,
} = require("@google/genai");

const {
  toolDefinitions,
} = require("./services/toolService");


// ==========================================
// GEMINI CLIENT
// ==========================================

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});


// ==========================================
// TEST TOOL SELECTION
// ==========================================

const testToolSelection = async () => {

  try {

    console.log(
      "\n=========================================="
    );

    console.log(
      "5.4 TOOL SELECTION TEST"
    );

    console.log(
      "==========================================\n"
    );


    const userMessage =
      "What is 25 multiplied by 4?";


    console.log(
      "User:",
      userMessage
    );


    // ======================================
    // SEND TOOL DEFINITION TO GEMINI
    // ======================================

    const response =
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


    // ======================================
    // CHECK MODEL RESPONSE
    // ======================================

    console.log(
      "\nGemini response received."
    );


    console.log(
      "\nFunction calls:"
    );

    console.log(
      response.functionCalls
    );


    // ======================================
    // CHECK WHETHER GEMINI SELECTED A TOOL
    // ======================================

    if (
      response.functionCalls &&
      response.functionCalls.length > 0
    ) {

      const functionCall =
        response.functionCalls[0];


      console.log(
        "\n========== TOOL SELECTED =========="
      );


      console.log(
        "Tool name:",
        functionCall.name
      );


      console.log(
        "Arguments:",
        functionCall.args
      );


      console.log(
        "==================================\n"
      );

    } else {

      console.log(
        "\nGemini did not select a tool."
      );


      console.log(
        "Gemini response:",
        response.text
      );

    }


  } catch (error) {

    console.error(
      "\n========== TOOL SELECTION ERROR =========="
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
// START TEST
// ==========================================

testToolSelection();