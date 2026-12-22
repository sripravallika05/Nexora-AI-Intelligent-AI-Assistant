const jwt = require("jsonwebtoken");

require("dotenv").config();

const token = jwt.sign(
  {
    userId: "user123",
    email: "test@example.com",
  },
  process.env.JWT_SECRET,
  {
    expiresIn: "1h",
  }
);

console.log("\n========== JWT TOKEN ==========\n");

console.log(token);

console.log(
  "\n========== TOKEN GENERATED ==========\n"
);
