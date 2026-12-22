import { useState } from "react";

function EmbeddingTest() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateEmbedding = async () => {
    if (!text.trim()) {
      alert("Please enter some text");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch(
        "http://localhost:5000/api/embeddings/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            text: text,
          }),
        }
      );

      const data = await response.json();

      console.log("EMBEDDING RESPONSE:", data);

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to generate embedding"
        );
      }

      setResult(data);
    } catch (error) {
      console.error("EMBEDDING TEST ERROR:", error);

      setResult({
        success: false,
        message: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Embedding Test</h2>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text to generate an embedding..."
        rows="5"
        cols="50"
      />

      <br />
      <br />

      <button
        onClick={generateEmbedding}
        disabled={loading}
      >
        {loading
          ? "Generating..."
          : "Generate Embedding"}
      </button>

      {result && (
        <div>
          <h3>Result</h3>

          <p>
            <strong>Success:</strong>{" "}
            {String(result.success)}
          </p>

          {result.text && (
            <p>
              <strong>Text:</strong>{" "}
              {result.text}
            </p>
          )}

          {result.dimensions && (
            <p>
              <strong>Dimensions:</strong>{" "}
              {result.dimensions}
            </p>
          )}

          {result.embedding && (
            <p>
              <strong>First 10 values:</strong>
              <br />
              {result.embedding
                .slice(0, 10)
                .join(", ")}
            </p>
          )}

          {result.message && (
            <p>
              <strong>Error:</strong>{" "}
              {result.message}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default EmbeddingTest;