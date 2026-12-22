require("dotenv").config();

const {
  executeTool,
} = require("./services/toolService");


const testSecurity = () => {

  console.log(
    "\n========== AGENT SECURITY TEST =========="
  );


  // ========================================
  // TEST 1 — ALLOWED TOOL
  // ========================================

  try {

    const result =
      executeTool(
        "calculator",
        {
          operation: "multiply",
          a: 10,
          b: 5,
        }
      );


    console.log(
      "\nAllowed tool result:",
      result
    );

  } catch (error) {

    console.error(
      error.message
    );

  }


  // ========================================
  // TEST 2 — UNAUTHORIZED TOOL
  // ========================================

  try {

    executeTool(
      "deleteDatabase",
      {}
    );

  } catch (error) {

    console.log(
      "\nUnauthorized tool blocked:"
    );

    console.log(
      error.message
    );

  }


  // ========================================
  // TEST 3 — INVALID INPUT
  // ========================================

  try {

    executeTool(
      "textLength",
      {
        text: 12345,
      }
    );

  } catch (error) {

    console.log(
      "\nInvalid input blocked:"
    );

    console.log(
      error.message
    );

  }


  console.log(
    "\n========== SECURITY TEST COMPLETE =========="
  );

};


testSecurity();