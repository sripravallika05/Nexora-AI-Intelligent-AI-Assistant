// ==========================================
// AI CONCURRENCY LIMITER
// ==========================================

const MAX_CONCURRENT_REQUESTS = 5;

let activeRequests = 0;

const waitingRequests = [];


// ==========================================
// PROCESS NEXT REQUEST
// ==========================================

const processNextRequest = () => {

  if (
    activeRequests >=
    MAX_CONCURRENT_REQUESTS
  ) {
    return;
  }


  if (
    waitingRequests.length === 0
  ) {
    return;
  }


  const nextRequest =
    waitingRequests.shift();


  activeRequests++;

  nextRequest();

};


// ==========================================
// CONCURRENCY MIDDLEWARE
// ==========================================

const concurrencyLimiter = (
  req,
  res,
  next
) => {

  const startRequest = () => {

    let completed = false;


    const release = () => {

      if (completed) {
        return;
      }

      completed = true;

      activeRequests--;

      processNextRequest();

    };


    res.on(
      "finish",
      release
    );

    res.on(
      "close",
      release
    );


    next();

  };


  if (
    activeRequests <
    MAX_CONCURRENT_REQUESTS
  ) {

    startRequest();

    return;
  }


  waitingRequests.push(
    startRequest
  );


  console.log(
    "AI request queued."
  );

};


module.exports = {
  concurrencyLimiter,
};