import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../api";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  function validate() {
    if (!name || !email || !password) return "All fields are required.";
    if (!/\S+@\S+\.\S+/.test(email)) return "Enter a valid email address.";
    if (password.length < 6) return "Password must be at least 6 characters.";
    return "";
  }

  async function submit(e) {
    e.preventDefault();
    setErr("");
    const v = validate();
    if (v) { setErr(v); return; }
    
    try {
      await register({ email, password });
      alert("Registration successful! Please log in.");
      navigate("/login");
    } catch (error) {
      setErr(error.message);
    }
  }

  return (
    <div className="auth-page">
      <div className="container-auth panel-card">
      <h2 style={{fontSize: '2rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '25px', textAlign: 'center'}}>Create Account</h2>

      <form onSubmit={submit}>
        <div className="form-group">
            <label>Full Name</label>
            <input 
              className="form-input" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="Enter name here" 
            />
        </div>
        
        <div className="form-group">
            <label>Work Email</label>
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
            placeholder="Choose a strong password" 
          />
        </div>



        {err && <div style={{color: '#e74c3c', fontSize: '0.9rem', marginBottom: '10px', textAlign: 'center'}}>{err}</div>}

        <button className="btn-primary" type="submit" style={{width: '100%', marginTop: '10px'}}>
            Register Account
        </button>
        
        
        
        <div style={{ marginTop: 20, textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Already have an account? <Link to="/login" style={{color: 'var(--primary)', fontWeight: '600'}}>Sign In</Link>
        </div>
      </form>
      </div>
    </div>
  );
}
