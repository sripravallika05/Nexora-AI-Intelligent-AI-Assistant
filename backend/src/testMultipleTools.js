require("dotenv").config();

const {
  GoogleGenAI,
} = require("@google/genai");

const {
  toolDefinitions,
} = require("./services/toolService");


const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});


const testMultipleTools = async () => {

  try {

    console.log(
      "\n=========================================="
    );

    console.log(
      "5.7 MULTIPLE TOOLS TEST"
    );

    console.log(
      "==========================================\n"
    );


    // ======================================
    // TEST 1 - CALCULATOR
    // ======================================

    const question1 =
      "What is 25 multiplied by 4?";


    console.log(
      "QUESTION 1:"
    );

    console.log(
      question1
    );


    const response1 =
      await ai.models.generateContent({

        model: "gemini-3.6-flash",

        contents: question1,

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
    // TEST 2 - TEXT LENGTH
    // ======================================

    const question2 =
      'How many characters are in "hello"?';


    console.log(
      "\n------------------------------------------"
    );

    console.log(
      "QUESTION 2:"
    );

    console.log(
      question2
    );


    const response2 =
      await ai.models.generateContent({

        model: "gemini-3.6-flash",

        contents: question2,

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
      response2.functionCalls
    );


    console.log(
      "\n=========================================="
    );

    console.log(
      "MULTIPLE TOOLS TEST COMPLETED"
    );

    console.log(
      "==========================================\n"
    );


  } catch (error) {

    console.error(
      "\n========== MULTIPLE TOOLS ERROR =========="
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


testMultipleTools();