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


const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});


// ==========================================
// AGENT SECURITY
// ==========================================

// Only tools defined here are allowed.
const allowedAgentTools = new Set(
  toolDefinitions.map(
    (tool) => tool.name
  )
);


// Maximum number of agent steps.
const MAX_AGENT_STEPS = 5;


// ==========================================
// RUN AI AGENT
// ==========================================

const runAgent = async (
  userMessage,
  sessionId = "default"
) => {

  console.log(
    "\n========== AI AGENT =========="
  );

  console.log(
    "Session:",
    sessionId
  );

  console.log(
    "User:",
    userMessage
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
    step <= MAX_AGENT_STEPS;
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
    // FINAL ANSWER
    // ======================================

    if (
      !functionCalls ||
      functionCalls.length === 0
    ) {

      console.log(
        "\n========== FINAL ANSWER =========="
      );

      console.log(
        response.text
      );

      console.log(
        "=================================="
      );


      const modelResponse =
        response.candidates[0].content;


      addToMemory(
        sessionId,
        modelResponse
      );


      return response.text;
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
    // PROCESS TOOL CALLS
    // ======================================

    for (
      const functionCall of functionCalls
    ) {

      console.log(
        "\nRequested tool:",
        functionCall.name
      );


      // ====================================
      // SECURITY CHECK 1
      // ====================================

      if (
        !allowedAgentTools.has(
          functionCall.name
        )
      ) {

        console.error(
          "SECURITY BLOCK:",
          functionCall.name
        );


        const securityResponse = {

          role: "user",

          parts: [

            {
              functionResponse: {

                name:
                  functionCall.name,

                response: {

                  error:
                    "This tool is not authorized.",

                },

              },

            },

          ],

        };


        contents.push(
          securityResponse
        );


        addToMemory(
          sessionId,
          securityResponse
        );


        continue;
      }


      // ====================================
      // SECURITY CHECK 2
      // ====================================

      if (
        !functionCall.args ||
        typeof functionCall.args !==
          "object"
      ) {

        console.error(
          "SECURITY BLOCK: Invalid arguments"
        );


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
        "Tool allowed:",
        functionCall.name
      );


      console.log(
        "Arguments:",
        functionCall.args
      );


      // ====================================
      // EXECUTE SAFE TOOL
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

        console.error(
          "Tool execution error:",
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


  // ========================================
  // MAX STEP SECURITY
  // ========================================

  throw new Error(
    "Agent stopped: maximum execution steps reached."
  );

};


module.exports = {
  runAgent,
};