const http = require("http");

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJ1c2VyMTIzIiwiZW1haWwiOiJ0ZXN0QGV4YW1wbGUuY29tIiwiaWF0IjoxNzk3NDg5MzY4LCJleHAiOjE3OTc0OTI5Njh9.vwW_NwAHEUmywfozvRIxWJYzydfhRm6qT9o8g3vF2Cc";

const data = JSON.stringify({
  message: "Explain RAG in simple words.",
});

const options = {
  hostname: "localhost",
  port: 5000,
  path: "/api/ai/chat/stream",
  method: "POST",

  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  },
};

const request = http.request(
  options,
  (response) => {
    console.log(
      "\n========== STREAMING RESPONSE ==========\n"
    );

    response.on("data", (chunk) => {
      process.stdout.write(
        chunk.toString()
      );
    });

    response.on("end", () => {
      console.log(
        "\n\n========== STREAM COMPLETE =========="
      );
    });
  }
);

request.on("error", (error) => {
  console.error(
    "Request Error:",
    error.message
  );
});

request.write(data);
request.end();