const {
  startAIRequest,
  endAIRequest,
} = require("../utils/aiLogger");


// ==========================================
// AI OBSERVABILITY MIDDLEWARE
// ==========================================

const aiObservability = (
  req,
  res,
  next
) => {

  // ========================================
  // START TRACKING
  // ========================================

  startAIRequest(req);


  // ========================================
  // TRACK RESPONSE
  // ========================================

  res.on(
    "finish",
    () => {

      endAIRequest(
        req,
        res.statusCode
      );

    }
  );


  // ========================================
  // CONTINUE
  // ========================================

  next();

};


module.exports = {
  aiObservability,
};