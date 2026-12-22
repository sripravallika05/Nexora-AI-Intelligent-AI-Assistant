require("dotenv").config();

const {
  GoogleGenAI,
} = require("@google/genai");

const {
  executeTool,
  toolDefinitions,
} = require("../services/toolService");

const {
  getMemory,
  addToMemory,
} = require("./agentMemory");

const {
  generateAIResponse,
} = require("../services/aiService");


const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});


// ==========================================
// SECURITY
// ==========================================

const allowedTools = new Set(
  toolDefinitions.map(
    (tool) => tool.name
  )
);


const MAX_STEPS = 5;


// ==========================================
// FINAL AI AGENT
// ==========================================

const runFinalAgent = async (
  userMessage,
  sessionId = "default"
) => {

  console.log(
    "\n=================================="
  );

  console.log(
    "        FINAL AI AGENT"
  );

  console.log(
    "=================================="
  );

  console.log(
    "User:",
    userMessage
  );

  console.log(
    "Session:",
    sessionId
  );


  // ========================================
  // GET MEMORY
  // ========================================

  const memory =
    getMemory(sessionId);


  // ========================================
  // SAVE USER MESSAGE
  // ========================================

  addToMemory(
    sessionId,
    {
      role: "user",
      parts: [
        {
          text: userMessage,
        },
      ],
    }
  );


  const contents = [
    ...memory,
  ];


  // ========================================
  // AGENT LOOP
  // ========================================

  for (
    let step = 1;
    step <= MAX_STEPS;
    step++
  ) {

    console.log(
      `\n========== AGENT STEP ${step} ==========`
    );


    const response =
      await ai.models.generateContent({

        model:
          "gemini-3.6-flash",

        contents,

        config: {

          tools: [
            {
              functionDeclarations:
                toolDefinitions,
            },
          ],

        },

      });


    const functionCalls =
      response.functionCalls;


    // ======================================
    // FINAL RESPONSE
    // ======================================

    if (
      !functionCalls ||
      functionCalls.length === 0
    ) {

      const finalAnswer =
        response.text;


      console.log(
        "\n========== FINAL ANSWER =========="
      );

      console.log(
        finalAnswer
      );

      console.log(
        "=================================="
      );


      addToMemory(
        sessionId,
        response.candidates[0].content
      );


      return finalAnswer;
    }


    // ======================================
    // PRESERVE MODEL RESPONSE
    // ======================================

    const modelResponse =
      response.candidates[0].content;


    contents.push(
      modelResponse
    );


    addToMemory(
      sessionId,
      modelResponse
    );


    // ======================================
    // EXECUTE TOOLS
    // ======================================

    for (
      const functionCall of functionCalls
    ) {

      console.log(
        "\nTool selected:",
        functionCall.name
      );


      // ====================================
      // SECURITY CHECK
      // ====================================

      if (
        !allowedTools.has(
          functionCall.name
        )
      ) {

        console.log(
          "SECURITY BLOCK:",
          functionCall.name
        );


        const blockedResponse = {

          role: "user",

          parts: [

            {
              functionResponse: {

                name:
                  functionCall.name,

                response: {

                  error:
                    "Unauthorized tool.",

                },

              },

            },

          ],

        };


        contents.push(
          blockedResponse
        );


        addToMemory(
          sessionId,
          blockedResponse
        );


        continue;
      }


      // ====================================
      // ARGUMENT VALIDATION
      // ====================================

      if (
        !functionCall.args ||
        typeof functionCall.args !==
          "object"
      ) {

        const invalidResponse = {

          role: "user",

          parts: [

            {
              functionResponse: {

                name:
                  functionCall.name,

                response: {

                  error:
                    "Invalid tool arguments.",

                },

              },

            },

          ],

        };


        contents.push(
          invalidResponse
        );


        addToMemory(
          sessionId,
          invalidResponse
        );


        continue;
      }


      console.log(
        "Arguments:",
        functionCall.args
      );


      // ====================================
      // EXECUTE TOOL
      // ====================================

      try {

        const result =
          executeTool(
            functionCall.name,
            functionCall.args
          );


        console.log(
          "Tool result:",
          result
        );


        const functionResponse = {

          role: "user",

          parts: [

            {
              functionResponse: {

                name:
                  functionCall.name,

                response: {
                  result,
                },

              },

            },

          ],

        };


        contents.push(
          functionResponse
        );


        addToMemory(
          sessionId,
          functionResponse
        );


      } catch (error) {

        console.log(
          "Tool error:",
          error.message
        );


        const errorResponse = {

          role: "user",

          parts: [

            {
              functionResponse: {

                name:
                  functionCall.name,

                response: {

                  error:
                    error.message,

                },

              },

            },

          ],

        };


        contents.push(
          errorResponse
        );


        addToMemory(
          sessionId,
          errorResponse
        );

      }

    }

  }


  throw new Error(
    "Agent stopped after reaching the maximum number of steps."
  );

};


module.exports = {
  runFinalAgent,
};