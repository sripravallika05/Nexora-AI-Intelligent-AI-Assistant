// ==========================================
// TEXT LENGTH TOOL
// ==========================================

const textLengthTool = (text) => {

  if (
    typeof text !== "string"
  ) {
    throw new Error(
      "Text must be a string."
    );
  }

  return text.length;
};


module.exports = {
  textLengthTool,
};