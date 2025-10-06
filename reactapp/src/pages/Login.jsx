import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  function validate() {
    if (!email) return "Email required";
    if (!/\S+@\S+\.\S+/.test(email)) return "Enter valid email";
    if (!password) return "Password required";
    if (password.length < 6) return "Password min 6 chars";
    return "";
  }

  function submit(e) {
    e.preventDefault();
    const v = validate();
    if (v) { setErr(v); return; }
    // demo auth
    localStorage.setItem("css_logged_in", "1");
    if (onLogin) onLogin();
    navigate("/home");
  }

  return (
    <div className="panel" style={{ maxWidth:480, margin:"28px auto" }}>
      <h2 style={{ marginTop:0 }}>Sign in</h2>

      <form onSubmit={submit}>
        <div className="field">
          <label>Email</label>
          <input 
            className="input" 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} // FIXED HERE
            placeholder="you@company.com" 
          />
        </div>

        <div className="field">
          <label>Password</label>
          <input 
            className="input" 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} // FIXED HERE
            placeholder="••••••" 
          />
        </div>

        {err && <div style={{color:"#b91c1c", marginBottom:10}}>{err}</div>}

        <div className="form-actions">
          <button className="btn-primary" type="submit">Sign in</button>
          <Link to="/register" className="btn-ghost">Create account</Link>
        </div>

        <div style={{ marginTop:12 }} className="small">Forgot password? <a href="#reset">Reset</a></div>
      </form>
    </div>
  );
}