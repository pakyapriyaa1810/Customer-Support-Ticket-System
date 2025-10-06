import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Landing() {
    const navigate = useNavigate();

    return (
        <div className="main-content" style={{textAlign: 'center', padding: '100px 20px'}}>
            <h1 style={{fontSize: '4rem', fontWeight: 900, color: 'var(--violet-800)', margin: '0 0 15px'}}>
                Expert Customer Support
            </h1>
            <p style={{fontSize: '1.5rem', color: 'var(--violet-600)', maxWidth: '800px', margin: '0 auto 40px'}}>
                Resolve issues faster, empower your team, and track everything with our professional, cloud-based ticket system.
            </p>
            <div style={{display: 'flex', justifyContent: 'center', gap: '20px'}}>
                <button 
                    className="btn-primary" 
                    onClick={() => navigate('/login')}
                >
                    Get Started (Login)
                </button>
                <button 
                    className="btn-secondary" 
                    onClick={() => navigate('/register')}
                >
                    Create Account
                </button>
            </div>
            
          
            {/* Feature Cards with Glassmorphic Style */}
            <div style={{marginTop: '80px'}}>
                <h3 className='page-header' style={{border: 'none', textAlign: 'center'}}>Core Capabilities</h3>
                <div className='ticket-grid' style={{gridTemplateColumns: 'repeat(3, 1fr)', maxWidth: '1000px', margin: '20px auto'}}>
                    <div className='panel-card'>
                        <div style={{fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)'}}>Fast Resolution</div>
                        <div style={{marginTop: '5px', color: 'var(--violet-600)'}}>Automated routing and SLA tracking ensures timely responses.</div>
                    </div>
                    <div className='panel-card'>
                        <div style={{fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)'}}>Centralized Data</div>
                        <div style={{marginTop: '5px', color: 'var(--violet-600)'}}>All communication, history, and status updates in one place.</div>
                    </div>
                    <div className='panel-card'>
                        <div style={{fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)'}}>Self-Service</div>
                        <div style={{marginTop: '5px', color: 'var(--violet-600)'}}>Empower customers with a searchable Knowledge Base.</div>
                    </div>
                </div>
            </div>
        </div>
    );
}