// ==========================================
// AI OBSERVABILITY LOGGER
// ==========================================

const generateRequestId = () => {

  return (
    "ai-" +
    Date.now() +
    "-" +
    Math.random()
      .toString(36)
      .substring(2, 8)
  );

};


// ==========================================
// START AI REQUEST
// ==========================================

const startAIRequest = (
  req
) => {

  const requestId =
    generateRequestId();

  req.aiRequestId =
    requestId;

  req.aiStartTime =
    Date.now();


  console.log(
    "\n========== AI REQUEST START =========="
  );

  console.log(
    "Request ID:",
    requestId
  );

  console.log(
    "Method:",
    req.method
  );

  console.log(
    "Route:",
    req.originalUrl
  );


  return requestId;

};


// ==========================================
// END AI REQUEST
// ==========================================

const endAIRequest = (
  req,
  statusCode
) => {

  const duration =
    Date.now() -
    req.aiStartTime;


  console.log(
    "\n========== AI REQUEST END =========="
  );

  console.log(
    "Request ID:",
    req.aiRequestId
  );

  console.log(
    "Status:",
    statusCode
  );

  console.log(
    "Response Time:",
    `${duration}ms`
  );

  console.log(
    "====================================\n"
  );

};


module.exports = {
  startAIRequest,
  endAIRequest,
};