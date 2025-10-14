import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login, setAuthToken } from "../api";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("User");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  function validate() {
    if (!email) return "Email required";
    if (!password) return "Password required";
    if (!/\S+@\S+\.\S+/.test(email)) return "Enter valid email";
    if (password.length < 6) return "Password min 6 chars";
    
    return "";
  }

  async function submit(e) {
    e.preventDefault();
    setErr("");
    const v = validate();
    if (v) { setErr(v); return; }
    
    try {
      const response = await login({ email, password, role });
      localStorage.setItem('token', response.token);
      localStorage.setItem('userEmail', response.email);
      localStorage.setItem('userRole', role);
      setAuthToken(response.token);
      onLogin();
      navigate("/home");
    } catch (error) {
      setErr(error.message);
    }
  }

  return (
    <div className="auth-page">
      <div className="container-auth panel-card">
      <h2 style={{fontSize: '2rem', fontWeight: 800, color: 'var(--violet-800)', marginBottom: '25px', textAlign: 'center'}}>Sign In</h2>

      <form onSubmit={submit}>
        <div className="form-group">
          <label>Email</label>
          <input 
            className="form-input" 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="Enter email here" 
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input 
            className="form-input" 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="Enter Password here" 
          />
        </div>

        <div className="form-group">
          <label>Role</label>
          <select 
            className="form-select" 
            value={role} 
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="User">User</option>
            <option value="Admin">Admin</option>
          </select>
        </div>

        {err && <div style={{color: 'var(--danger)', fontSize: '0.9rem', marginBottom: '10px', textAlign: 'center'}}>{err}</div>}

        <button className="btn-primary" type="submit" style={{width: '100%', marginTop: '10px'}}>
            Sign In
        </button>
        
        <div style={{ marginTop: 20, textAlign: 'center', fontSize: '0.9rem', color: 'var(--violet-600)' }}>
            Don't have an account? <Link to="/register" style={{color: 'var(--primary)', fontWeight: '600'}}>Register here</Link>
        </div>
      </form>
      </div>
    </div>
  );
}
