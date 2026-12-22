const express = require("express");

const {
  queryRAG,
} = require("../controllers/ragController");

const router = express.Router();

router.post(
  "/query",
  queryRAG
);

module.exports = router;