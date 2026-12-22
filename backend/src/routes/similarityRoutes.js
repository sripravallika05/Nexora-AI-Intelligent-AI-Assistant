const express = require("express");

const {
  compareTexts,
} = require("../controllers/similarityController");

const router = express.Router();

router.post(
  "/compare",
  compareTexts
);

module.exports = router;