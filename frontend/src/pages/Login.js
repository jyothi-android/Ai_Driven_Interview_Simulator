import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("http://localhost:8080/api/auth/login", {
        email,
        password,
      });

      if (res.data && res.data.user) {
        const userData = {
          id: res.data.user.id,
          name: res.data.user.name,
          email: res.data.user.email,
          profileImage:
            res.data.user.profileImage ||
            "https://cdn-icons-png.flaticon.com/512/149/149071.png",
        };

        // ✅ Save user info globally
        localStorage.setItem("user", JSON.stringify(userData));

        alert(`Welcome ${userData.name}!`);
        navigate("/dashboard");
      } else {
        setError("Invalid server response.");
      }
    } catch (err) {
      console.error(err);
      setError("Invalid email or password. Try again.");
    }
  };

  return (
    <div style={styles.container}>
      <h2>🔐 Login</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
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
          Login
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
    background: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: 8,
    padding: "10px 0",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default Login;
