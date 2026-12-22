import { useState } from "react";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const [page, setPage] = useState("login");

  const token = localStorage.getItem("token");

  if (token) {
    return (
      <div>
        <Home />

        <br />

        <button
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.location.reload();
          }}
        >
          Logout
        </button>
      </div>
    );
  }

  if (page === "register") {
    return (
      <div>
        <Register />

        <br />

        <button
          onClick={() => setPage("login")}
        >
          Already have an account? Login
        </button>
      </div>
    );
  }

  return (
    <div>
      <Login />

      <br />

      <button
        onClick={() => setPage("register")}
      >
        Create a new account
      </button>
    </div>
  );
}

export default App;