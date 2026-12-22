import { useState } from "react";

function RAGTest() {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");
  const [sources, setSources] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const askQuestion = async () => {
    if (!query.trim()) {
      setError("Please enter a question.");
      return;
    }

    setLoading(true);
    setAnswer("");
    setSources([]);
    setError("");

    try {
      // ========================================
      // GET JWT TOKEN
      // ========================================

      const token =
        localStorage.getItem("token");

      if (!token) {
        throw new Error(
          "Authentication token not found. Please login first."
        );
      }


      // ========================================
      // CALL AI ORCHESTRATOR
      // ========================================

      const response = await fetch(
        "http://localhost:5000/api/ai/orchestrate",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",

            Authorization:
              `Bearer ${token}`,
          },

          body: JSON.stringify({
            message:
              query.trim(),

            sessionId:
              "frontend-session",
          }),
        }
      );


      // ========================================
      // READ RESPONSE
      // ========================================

      const data =
        await response.json();

      console.log(
        "AI RESPONSE:",
        data
      );


      // ========================================
      // ERROR
      // ========================================

      if (!response.ok) {

        throw new Error(
          data.message ||
            "AI request failed."
        );

      }


      // ========================================
      // SET ANSWER
      // ========================================

      setAnswer(
        data.answer || ""
      );


      // ========================================
      // SET SOURCES
      // ========================================

      setSources(
        data.sources || []
      );

    } catch (error) {

      console.error(
        "AI FRONTEND ERROR:",
        error
      );

      setError(
        error.message
      );

    } finally {

      setLoading(false);

    }
  };


  return (
    <div>

      <h2>
        Nexora AI — Intelligent AI Assistant
      </h2>


      <textarea
        value={query}

        onChange={(e) =>
          setQuery(
            e.target.value
          )
        }

        placeholder="Ask a question..."

        rows="5"

        cols="60"
      />


      <br />
      <br />


      <button
        onClick={askQuestion}

        disabled={loading}
      >

        {loading
          ? "Generating..."
          : "Ask Question"}

      </button>


      {error && (
        <p>

          <strong>
            Error:
          </strong>{" "}

          {error}

        </p>
      )}


      {answer && (
        <div>

          <h3>
            Answer
          </h3>

          <p>
            {answer}
          </p>

        </div>
      )}


      {sources.length > 0 && (
        <div>

          <h3>
            Retrieved Sources
          </h3>


          {sources.map(
            (source, index) => (

              <div
                key={
                  source.id ||
                  index
                }

                style={{
                  border:
                    "1px solid #ccc",

                  padding:
                    "10px",

                  marginBottom:
                    "10px",
                }}
              >

                <p>

                  <strong>
                    Source {index + 1}
                  </strong>

                </p>


                <p>

                  <strong>
                    Document ID:
                  </strong>{" "}

                  {source.documentId ||
                    source.id ||
                    "N/A"}

                </p>


                <p>

                  <strong>
                    Text:
                  </strong>{" "}

                  {source.text ||
                    "N/A"}

                </p>


                <p>

                  <strong>
                    Similarity:
                  </strong>{" "}

                  {typeof source.similarity ===
                  "number"
                    ? source.similarity.toFixed(
                        4
                      )
                    : "N/A"}

                </p>


                {typeof source.similarity ===
                  "number" && (
                    <p>

                      <strong>
                        Similarity %:
                      </strong>{" "}

                      {(
                        source.similarity *
                        100
                      ).toFixed(2)}

                      %

                    </p>
                  )}

              </div>

            )
          )}

        </div>
      )}

    </div>
  );
}

export default RAGTest;