// src/pages/Login.js
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  function validate() {
    if (!email) return "Email required";
    if (!/\S+@\S+\.\S+/.test(email)) return "Enter a valid email";
    if (!password) return "Password required";
    if (password.length < 6) return "Password must be at least 6 characters";
    return "";
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = validate();
    if (v) return setErr(v);
    // Demo login: set local flag and redirect to dashboard
    localStorage.setItem("css_demo_logged_in", "1");
    navigate("/dashboard");
  };

  return (
    <div className="panel" style={{ maxWidth: 480, margin: "24px auto" }}>
      <h2 style={{ marginTop: 0 }}>Sign in to SupportSuite</h2>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label>Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} />
        </div>

        <div className="field">
          <label>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>

        {err && <div style={{ color: "var(--danger)", marginBottom: 12 }}>{err}</div>}

        <div className="form-btns">
          <button type="submit" className="btn btn-primary">Sign In</button>
          <Link to="/register" className="btn btn-ghost" style={{ alignSelf: "center" }}>Create account</Link>
        </div>
      </form>
    </div>
  );
}
