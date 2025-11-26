// src/pages/AdminLogin.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/images/PNGO-logo.png";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", { email, password });

      // Save token or session data
      localStorage.setItem("adminToken", res.data.token);

      navigate("/admin/dashboard"); // Redirect to admin dashboard
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background: "linear-gradient(135deg, #000824, #1a1a40)",
      }}
    >
      <div
        className="card shadow-lg p-4 p-md-5"
        style={{
          width: "100%",
          maxWidth: "420px",
          borderRadius: "16px",
          backgroundColor: "rgba(255,255,255,0.95)",
        }}
      >
        {/* Logo */}
        <div className="text-center mb-4">
          <img src={logo} alt="PNGO Logo" style={{ height: "60px", marginBottom: "12px" }} />
          <h4 className="fw-bold">Admin Login</h4>
        </div>

        {/* Error message */}
        {error && <div className="alert alert-danger py-2">{error}</div>}

        {/* Form */}
        <form onSubmit={handleLogin}>
          <div className="form-floating mb-3">
            <input
              type="email"
              className="form-control"
              id="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <label htmlFor="email">Email address</label>
          </div>

          <div className="form-floating mb-3">
            <input
              type="password"
              className="form-control"
              id="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <label htmlFor="password">Password</label>
          </div>

          <button type="submit" className="btn btn-primary w-100 py-2 mb-3">
            Login
          </button>

          <div className="d-flex justify-content-between small">
            <a href="/forgot-password" className="text-decoration-none">Forgot Password?</a>
            <a href="/" className="text-decoration-none">Back to Home</a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
