import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config";

function Login() {
  const navigate = useNavigate();
  const role = localStorage.getItem("selectedRole");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post(`${API_BASE_URL}/api/auth/login`, {
        email: email,
        password: password,
        role: role,
      });

      // Save token + role from backend
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      alert("Login Successful!");

      // Redirect based on role
      if (res.data.role === "ADMIN") navigate("/admin");
      if (res.data.role === "VENDOR") navigate("/vendor/products");
      if (res.data.role === "BUYER") navigate("/buyer");

    } catch (error) {
      alert("Invalid Credentials");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Login as {role}</h2>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={styles.input}
      />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={styles.input}
      />

      <button onClick={handleLogin} style={styles.button}>
        Login
      </button>
      <p style={{ marginTop: "15px" }}>
  New user?{" "}
  <span
    style={{ color: "blue", cursor: "pointer" }}
    onClick={() => navigate("/register")}
  >
    Create Account
  </span>
</p>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px",
  },
  input: {
    display: "block",
    margin: "10px auto",
    padding: "10px",
    width: "250px",
  },
  button: {
    padding: "10px 20px",
    marginTop: "10px",
    cursor: "pointer",
  },
};

export default Login;