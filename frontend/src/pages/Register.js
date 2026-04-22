import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8080/api/auth/register", {
        name,
        email,
        password,
      });

      alert("✅ Registration successful! Please login.");
      navigate("/login"); // ✅ Redirect to login
    } catch (err) {
      console.error(err);
      setError("❌ Registration failed. Try again.");
    }
  };

  return (
    <div style={styles.container}>
      <h2>🧾 Register</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={styles.input}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={styles.input}
        />
        <button type="submit" style={styles.button}>
          Register
        </button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: 40,
    fontFamily: "Poppins, sans-serif",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 15,
    width: 300,
    margin: "auto",
  },
  input: {
    padding: 10,
    fontSize: 16,
    borderRadius: 8,
    border: "1px solid #ddd",
  },
  button: {
    background: "#10b981",
    color: "white",
    border: "none",
    borderRadius: 8,
    padding: "10px 0",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default Register;
