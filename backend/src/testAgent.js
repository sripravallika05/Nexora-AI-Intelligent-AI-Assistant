require("dotenv").config();

const {
  runAgent,
} = require("./agents/agent");

const testAgent = async () => {
  try {

    const result =
      await runAgent(
        'Calculate 25 multiplied by 4. Then use the textLength tool to count the characters in the result.'
      );

    console.log(
      "\nAgent completed successfully."
    );

    console.log(
      "Final Result:",
      result
    );

  } catch (error) {

    console.error(
      "\nAgent error:"
    );

    console.error(
      error.message
    );
  }
};

testAgent();