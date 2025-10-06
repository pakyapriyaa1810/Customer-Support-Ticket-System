import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register({ onRegister }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  function validate() {
    if (!name) return "Name required";
    if (!email) return "Email required";
    if (!/\S+@\S+\.\S+/.test(email)) return "Enter valid email";
    if (!password || password.length < 6) return "Password min 6 chars";
    return "";
  }

  function submit(e) {
    e.preventDefault();
    const v = validate();
    if (v) { setErr(v); return; }
    // demo register
    localStorage.setItem("css_logged_in", "1");
    if (onRegister) onRegister();
    navigate("/home");
  }

  return (
    <div className="panel" style={{ maxWidth:700, margin:"24px auto" }}>
      <h2 style={{ marginTop:0 }}>Create account</h2>
      <form onSubmit={submit}>
        <div className="form-row" style={{ display:"flex", gap:12 }}>
          <div style={{ flex:1 }} className="field">
            <label>Full name</label>
            <input 
              className="input" 
              value={name} 
              onChange={(e) => setName(e.target.value)} // FIXED HERE
              placeholder="Jane Doe" 
            />
          </div>
          <div style={{ flex:1 }} className="field">
            <label>Work email</label>
            <input 
              className="input" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} // FIXED HERE
              placeholder="you@company.com" 
            />
          </div>
        </div>

        <div className="field">
          <label>Password</label>
          <input 
            className="input" 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} // FIXED HERE
            placeholder="Choose a strong password" 
          />
          <div className="small">6+ characters recommended.</div>
        </div>

        {err && <div style={{color:"#b91c1c", marginBottom:10}}>{err}</div>}

        <div className="form-actions">
          <button className="btn-primary" type="submit">Create account</button>
          <button type="button" className="btn-ghost" onClick={()=>navigate("/login")}>Already have an account?</button>
        </div>
      </form>
    </div>
  );
}