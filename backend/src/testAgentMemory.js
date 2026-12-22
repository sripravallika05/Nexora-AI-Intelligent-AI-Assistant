require("dotenv").config();

const {
  runAgent,
} = require("./agents/agent");


const testMemory = async () => {

  try {

    const sessionId =
      "pravallika-session";


    console.log(
      "\n========== FIRST MESSAGE =========="
    );


    await runAgent(
      "My name is Pravallika.",
      sessionId
    );


    console.log(
      "\n========== SECOND MESSAGE =========="
    );


    const result =
      await runAgent(
        "What is my name?",
        sessionId
      );


    console.log(
      "\nFinal Result:",
      result
    );


  } catch (error) {

    console.error(
      "\nAgent memory error:"
    );

    console.error(
      error.message
    );

  }

};


testMemory();