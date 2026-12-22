const API_URL =
  "http://localhost:5000/api/ai/orchestrate";

export async function sendMessageToAI(
  message,
  mode = "general",
  context = ""
) {
  try {
    const token =
      localStorage.getItem("token");

    if (!token) {
      throw new Error(
        "Authentication token not found. Please login first."
      );
    }

    const response = await fetch(
      API_URL,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",

          Authorization:
            `Bearer ${token}`,
        },

        body: JSON.stringify({
          message,
          mode,
          context,
          sessionId:
            "frontend-session",
        }),
      }
    );

    const data =
      await response.json();

    console.log(
      "BACKEND RESPONSE:",
      data
    );

    if (!response.ok) {
      throw new Error(
        data.message ||
          "Failed to get AI response."
      );
    }

    return {
      ...data,
      reply: data.answer || "",
    };
  } catch (error) {
    console.error(
      "FRONTEND AI ERROR:",
      error
    );

    throw error;
  }
}