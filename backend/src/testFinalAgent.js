require("dotenv").config();

const {
  runFinalAgent,
} = require("./agents/finalAgent");


const testFinalAgent = async () => {

  try {

    const sessionId =
      "pravallika-final-session";


    const result =
      await runFinalAgent(
        'Calculate 25 multiplied by 4, then count the characters in the result.',
        sessionId
      );


    console.log(
      "\n=================================="
    );

    console.log(
      "FINAL AGENT RESULT:"
    );

    console.log(
      result
    );

    console.log(
      "=================================="
    );


  } catch (error) {

    console.error(
      "\nFINAL AGENT ERROR:"
    );

    console.error(
      error.message
    );

  }

};


testFinalAgent();