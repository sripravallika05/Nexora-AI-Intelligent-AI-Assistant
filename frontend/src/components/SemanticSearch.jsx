import { useState } from "react";

function SemanticSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchDocuments = async () => {
    if (!query.trim()) {
      setError("Please enter a search query.");
      return;
    }

    setLoading(true);
    setResults([]);
    setError("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/semantic-search/search",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            query: query,
          }),
        }
      );

      const data = await response.json();

      console.log(
        "SEMANTIC SEARCH RESPONSE:",
        data
      );

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Semantic search failed"
        );
      }

      setResults(data.results);
    } catch (error) {
      console.error(
        "SEMANTIC SEARCH ERROR:",
        error
      );

      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Semantic Search</h2>

      <textarea
        value={query}
        onChange={(e) =>
          setQuery(e.target.value)
        }
        placeholder="Ask something, for example: What is inheritance?"
        rows="4"
        cols="60"
      />

      <br />
      <br />

      <button
        onClick={searchDocuments}
        disabled={loading}
      >
        {loading
          ? "Searching..."
          : "Search"}
      </button>

      {error && (
        <p>
          <strong>Error:</strong>{" "}
          {error}
        </p>
      )}

      {results.length > 0 && (
        <div>
          <h3>Search Results</h3>

          {results.map((result, index) => (
            <div
              key={result.id}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                marginBottom: "10px",
              }}
            >
              <p>
                <strong>
                  Rank: {index + 1}
                </strong>
              </p>

              <p>
                <strong>
                  Document ID:
                </strong>{" "}
                {result.id}
              </p>

              <p>
                <strong>
                  Text:
                </strong>{" "}
                {result.text}
              </p>

              <p>
                <strong>
                  Similarity:
                </strong>{" "}
                {result.similarity.toFixed(4)}
              </p>

              <p>
                <strong>
                  Percentage:
                </strong>{" "}
                {(result.similarity * 100).toFixed(2)}
                %
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SemanticSearch;