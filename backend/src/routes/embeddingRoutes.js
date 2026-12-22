const express = require("express");

const {
  createEmbedding,
} = require("../controllers/embeddingController");

const router = express.Router();

router.post(
  "/create",
  createEmbedding
);

module.exports = router;