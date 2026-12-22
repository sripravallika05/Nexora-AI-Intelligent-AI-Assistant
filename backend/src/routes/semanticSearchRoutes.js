const express = require("express");

const {
  searchDocuments,
} = require("../controllers/semanticSearchController");

const router = express.Router();

router.post(
  "/search",
  searchDocuments
);

module.exports = router;