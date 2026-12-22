const chunkText = (
  text,
  chunkSize = 80,
  overlap = 20
) => {
  if (!text || typeof text !== "string") {
    return [];
  }

  if (chunkSize <= 0) {
    throw new Error("Chunk size must be greater than 0");
  }

  if (overlap < 0 || overlap >= chunkSize) {
    throw new Error(
      "Overlap must be greater than or equal to 0 and smaller than chunk size"
    );
  }

  const words = text
    .trim()
    .split(/\s+/);

  const chunks = [];

  let start = 0;

  while (start < words.length) {
    const end = Math.min(
      start + chunkSize,
      words.length
    );

    const chunk = words
      .slice(start, end)
      .join(" ");

    if (chunk.trim()) {
      chunks.push(chunk);
    }

    if (end === words.length) {
      break;
    }

    start += chunkSize - overlap;
  }

  return chunks;
};

module.exports = {
  chunkText,
};