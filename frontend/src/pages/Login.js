import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Get selectedTrain from navigation state (from Search)
  const selectedTrain = location.state?.selectedTrain;

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:5000/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        return;
      }

      
      if (data.user.role === "admin") {
        localStorage.setItem("admin", JSON.stringify(data.user));
        navigate("/admin-dashboard");
      } else {
        // Save normal user and selected train
        localStorage.setItem("user", JSON.stringify(data.user));
        if (selectedTrain) {
          localStorage.setItem("selectedTrain", JSON.stringify(selectedTrain));
        }
        navigate("/booking");
      }
    } catch (err) {
      console.error(err);
      setError("Error connecting to server. Try again.");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "40px auto", fontFamily: "Arial, sans-serif", padding: 20 }}>
      <h1>Login</h1>
      <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={{ padding: 10 }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          style={{ padding: 10 }}
        />
        <button type="submit" style={{
          padding: 12,
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          cursor: "pointer",
          borderRadius: 4,
        }}>Login</button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>

      <p>
        New user? <a href="/signup">Sign up here</a>
      </p>
      <p>
        <a href="/admin-login" style={{ color: "#bb2217ff", fontWeight: "bold" }}>
          Admin Login
        </a>
      </p>
    </div>
  );
}
