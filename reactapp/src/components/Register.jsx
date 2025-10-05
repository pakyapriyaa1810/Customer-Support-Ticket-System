// src/pages/Register.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  function validate() {
    if (!name) return "Name required";
    if (!email) return "Email required";
    if (!/\S+@\S+\.\S+/.test(email)) return "Enter a valid email";
    if (!password || password.length < 6) return "Password must be at least 6 characters";
    return "";
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = validate();
    if (v) return setErr(v);
    // Demo register: mark as logged in and redirect
    localStorage.setItem("css_demo_logged_in", "1");
    navigate("/dashboard");
  };

  return (
    <div className="panel" style={{ maxWidth: 600, margin: "24px auto" }}>
      <h2 style={{ marginTop: 0 }}>Create your account</h2>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label>Full name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div className="field">
          <label>Work email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div className="field">
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <div className="small">Use at least 6 characters.</div>
        </div>

        {err && <div style={{ color: "var(--danger)", marginBottom: 12 }}>{err}</div>}

        <div className="form-btns">
          <button type="submit" className="btn btn-primary">Create account</button>
          <button type="button" className="btn btn-ghost" onClick={() => navigate("/login")}>Already have an account?</button>
        </div>
      </form>
    </div>
  );
}
