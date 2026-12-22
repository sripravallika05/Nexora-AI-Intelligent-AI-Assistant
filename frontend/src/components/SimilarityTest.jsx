import { useState } from "react";

function SimilarityTest() {
  const [textA, setTextA] = useState("");
  const [textB, setTextB] = useState("");

  const [similarity, setSimilarity] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const compareTexts = async () => {
    if (!textA.trim() || !textB.trim()) {
      setError(
        "Please enter both texts."
      );
      return;
    }

    setLoading(true);
    setSimilarity(null);
    setError("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/similarity/compare",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            textA,
            textB,
          }),
        }
      );

      const data =
        await response.json();

      console.log(
        "SIMILARITY RESPONSE:",
        data
      );

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to compare texts"
        );
      }

      setSimilarity(
        data.similarity
      );
    } catch (error) {
      console.error(
        "SIMILARITY TEST ERROR:",
        error
      );

      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>
        Semantic Similarity Test
      </h2>

      <div>
        <label>
          Text A:
        </label>

        <br />

        <textarea
          value={textA}
          onChange={(e) =>
            setTextA(e.target.value)
          }
          placeholder="Enter the first text..."
          rows="4"
          cols="50"
        />
      </div>

      <br />

      <div>
        <label>
          Text B:
        </label>

        <br />

        <textarea
          value={textB}
          onChange={(e) =>
            setTextB(e.target.value)
          }
          placeholder="Enter the second text..."
          rows="4"
          cols="50"
        />
      </div>

      <br />

      <button
        onClick={compareTexts}
        disabled={loading}
      >
        {loading
          ? "Comparing..."
          : "Compare Texts"}
      </button>

      {error && (
        <p>
          <strong>
            Error:
          </strong>{" "}
          {error}
        </p>
      )}

      {similarity !== null && (
        <div>
          <h3>
            Similarity Score
          </h3>

          <p>
            {similarity.toFixed(4)}
          </p>

          <p>
            Percentage:
            {" "}
            {(similarity * 100).toFixed(2)}
            %
          </p>
        </div>
      )}
    </div>
  );
}

export default SimilarityTest;