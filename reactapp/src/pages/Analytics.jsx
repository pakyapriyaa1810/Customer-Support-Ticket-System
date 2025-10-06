import React from 'react';

export default function Analytics() {
    return (
        <div>
            <h1 className="page-header">Analytics & Reporting</h1>

            {/* Metric Summary Cards */}
            <div className="ticket-grid" style={{marginBottom: '30px', gridTemplateColumns: 'repeat(4, 1fr)', gap: '25px'}}>
                <div className="panel-card" style={{borderLeft: '5px solid var(--primary)'}}>
                    <div style={{fontSize: '1rem', color: 'var(--text-muted)'}}>Ticket Volume (Q3)</div>
                    <div style={{fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)'}}>1,250</div>
                </div>
                <div className="panel-card" style={{borderLeft: '5px solid #2ecc71'}}>
                    <div style={{fontSize: '1rem', color: 'var(--text-muted)'}}>Avg. Resolution Time</div>
                    <div style={{fontSize: '2.5rem', fontWeight: 800, color: '#2ecc71'}}>4.2 Hrs</div>
                </div>
                <div className="panel-card" style={{borderLeft: '5px solid #f39c12'}}>
                    <div style={{fontSize: '1rem', color: 'var(--text-muted)'}}>SLA Met Rate</div>
                    <div style={{fontSize: '2.5rem', fontWeight: 800, color: '#f39c12'}}>98.5%</div>
                </div>
                <div className="panel-card" style={{borderLeft: '5px solid #e74c3c'}}>
                    <div style={{fontSize: '1rem', color: 'var(--text-muted)'}}>Escalations YTD</div>
                    <div style={{fontSize: '2.5rem', fontWeight: 800, color: '#e74c3c'}}>12</div>
                </div>
            </div>

            {/* Chart Placeholders */}
            <div className="ticket-grid" style={{gridTemplateColumns: '1fr 1fr', gap: '30px'}}>
                <div className="panel-card" style={{height: '400px'}}>
                    <h3 style={{marginTop: 0}}>Ticket Volume Trend (Placeholder)</h3>
                    <p style={{color: 'var(--text-muted)'}}>A clean line chart showing ticket creation over time would be implemented here.</p>
                </div>
                <div className="panel-card" style={{height: '400px'}}>
                    <h3 style={{marginTop: 0}}>Status Distribution (Placeholder)</h3>
                    <p style={{color: 'var(--text-muted)'}}>A dynamic pie chart visualizing Open, Resolved, and Closed tickets.</p>
                </div>
            </div>
        </div>
    );
}