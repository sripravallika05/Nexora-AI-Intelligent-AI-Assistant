const http = require("http");

const token =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJ1c2VyMTIzIiwiZW1haWwiOiJ0ZXN0QGV4YW1wbGUuY29tIiwiaWF0IjoxNzk3NTc1NjgxLCJleHAiOjE3OTc1NzkyODF9.b6hViXKKAza-jQxyNmdIyq_qotDVcDvx-1qWlLBuVJM";

const data = JSON.stringify({
  message:
    "Calculate 5 multiplied by 4",

  sessionId:
    "test-session",
});

const options = {
  hostname: "localhost",

  port: 5000,

  path: "/api/ai/orchestrate",

  method: "POST",

  headers: {
    "Content-Type":
      "application/json",

    Authorization:
      `Bearer ${token}`,
  },
};

const request = http.request(
  options,
  (response) => {

    console.log(
      "\n========== ORCHESTRATOR API RESPONSE ==========\n"
    );

    console.log(
      "Status:",
      response.statusCode
    );

    response.on(
      "data",
      (chunk) => {
        process.stdout.write(
          chunk.toString()
        );
      }
    );

    response.on(
      "end",
      () => {
        console.log(
          "\n\n========== REQUEST COMPLETE =========="
        );
      }
    );
  }
);

request.on(
  "error",
  (error) => {
    console.error(
      "Request Error:",
      error.message
    );
  }
);

request.write(data);

request.end();