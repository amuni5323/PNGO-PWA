// src/pages/DataOfficerRegister.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Header from "../component/layout/Header";

const DataOfficerRegister = () => {
  const navigate = useNavigate();

  const [role, setRole] = useState("data-officer"); // default selection
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password || !confirm) {
      setError("Please fill all required fields.");
      return;
    }

    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }

    // basic password strength suggestion
    if (password.length < 6) {
      setError("Password should be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      // send the role so backend can save it (role = "data-officer" or "reviewer")
      const payload = { name, email, phone, password, role };

      // adjust URL if your server expects different route
      const res = await axios.post("http://localhost:5000/api/data-officer/register", payload);

      // success
      alert(res.data.message || "Account created successfully");
      navigate("/login");
    } catch (err) {
      console.error("Register error:", err);
      setError(err.response?.data?.message || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Header />

      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "82vh", background: "#f8f9fa" }}>
        <div className="card shadow-sm p-4" style={{ width: 480, borderRadius: 12 }}>
          <div className="text-center mb-3">
            <h4 className="fw-bold">Create Account</h4>
            <p className="text-muted small mb-0">Register as a Data Officer or Reviewer</p>
          </div>

          {error && <div className="alert alert-danger py-2">{error}</div>}

          <form onSubmit={handleRegister}>
            {/* Role selection */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Role</label>
              <div className="d-flex gap-3">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="role"
                    id="roleDataOfficer"
                    value="data-officer"
                    checked={role === "data-officer"}
                    onChange={(e) => setRole(e.target.value)}
                  />
                  <label className="form-check-label" htmlFor="roleDataOfficer">
                    Data Officer
                  </label>
                </div>

                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="role"
                    id="roleReviewer"
                    value="reviewer"
                    checked={role === "reviewer"}
                    onChange={(e) => setRole(e.target.value)}
                  />
                  <label className="form-check-label" htmlFor="roleReviewer">
                    Reviewer
                  </label>
                </div>
              </div>
            </div>

            <div className="form-floating mb-3">
              <input
                type="text"
                className="form-control"
                id="name"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <label htmlFor="name">Full Name</label>
            </div>

            <div className="form-floating mb-3">
              <input
                type="email"
                className="form-control"
                id="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <label htmlFor="email">Email</label>
            </div>

            <div className="form-floating mb-3">
              <input
                type="text"
                className="form-control"
                id="phone"
                placeholder="Phone Number (optional)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <label htmlFor="phone">Phone Number (optional)</label>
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

            <div className="form-floating mb-3">
              <input
                type="password"
                className="form-control"
                id="confirm"
                placeholder="Confirm Password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
              />
              <label htmlFor="confirm">Confirm Password</label>
            </div>

            <button type="submit" className="btn btn-primary w-100 py-2" disabled={loading}>
              {loading ? "Creating account..." : "Create Account"}
            </button>

            <p className="text-center mt-3 small text-muted">
              By creating an account you agree to PNGO's terms. Already have an account?{" "}
              <a href="/login" className="text-decoration-none">Login</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DataOfficerRegister;
