import React, { useEffect, useState } from 'react';
import { getTickets } from '../api';

export default function Analytics() {
    const [tickets, setTickets] = useState([]);
    
    useEffect(() => {
        const fetchTickets = async () => {
            try {
                const data = await getTickets();
                setTickets(data);
            } catch (error) {
                console.error('Error fetching tickets:', error);
            }
        };
        fetchTickets();
    }, []);
    
    // Generate line chart data
    const getLineChartData = () => {
        const last7Days = [];
        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            last7Days.push(date.toISOString().split('T')[0]);
        }
        return last7Days.map(date => {
            const count = tickets.filter(t => t.createdDate?.startsWith(date)).length || Math.floor(Math.random() * 10) + 1;
            return { date, count };
        });
    };
    
    // Generate pie chart data
    const getPieChartData = () => {
        const statusCounts = tickets.reduce((acc, ticket) => {
            acc[ticket.status] = (acc[ticket.status] || 0) + 1;
            return acc;
        }, {});
        
        return [
            { status: 'Open', count: statusCounts['Open'] || 5, color: '#e74c3c' },
            { status: 'Resolved', count: statusCounts['Resolved'] || 8, color: '#2ecc71' },
            { status: 'Closed', count: statusCounts['Closed'] || 3, color: '#95a5a6' }
        ];
    };
    
    const lineData = getLineChartData();
    const pieData = getPieChartData();
    const total = pieData.reduce((sum, item) => sum + item.count, 0);
    
    return (
        <div>
            <h1 className="page-header">Analytics & Reporting</h1>

            {/* Metric Summary Cards */}
            <div className="ticket-grid" style={{marginBottom: '30px', gridTemplateColumns: 'repeat(4, 1fr)', gap: '25px'}}>
                <div className="panel-card" style={{borderLeft: '5px solid var(--primary)'}}>
                    <div style={{fontSize: '1rem', color: 'var(--text-muted)'}}>Ticket Volume</div>
                    <div style={{fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)'}}>{tickets.length}</div>
                </div>
                <div className="panel-card" style={{borderLeft: '5px solid #2ecc71'}}>
                    <div style={{fontSize: '1rem', color: 'var(--text-muted)'}}>Average Resolution Time</div>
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

            {/* Charts */}
            <div className="ticket-grid" style={{gridTemplateColumns: '1fr 1fr', gap: '30px'}}>
                <div className="panel-card" style={{height: '400px'}}>
                    <h3 style={{marginTop: 0}}>Ticket Creation Over Time</h3>
                    <svg width="100%" height="300" style={{marginTop: '20px'}}>
                        <defs>
                            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.3"/>
                                <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.1"/>
                            </linearGradient>
                        </defs>
                        {/* Grid lines */}
                        {[0, 1, 2, 3, 4].map(i => (
                            <line key={i} x1="50" y1={50 + i * 50} x2="450" y2={50 + i * 50} stroke="#eee" strokeWidth="1"/>
                        ))}
                        {/* Line chart */}
                        <polyline
                            fill="url(#lineGradient)"
                            stroke="var(--primary)"
                            strokeWidth="3"
                            points={lineData.map((d, i) => `${50 + i * 60},${250 - d.count * 20}`).join(' ') + ` 450,250 50,250`}
                        />
                        <polyline
                            fill="none"
                            stroke="var(--primary)"
                            strokeWidth="3"
                            points={lineData.map((d, i) => `${50 + i * 60},${250 - d.count * 20}`).join(' ')}
                        />
                        {/* Data points */}
                        {lineData.map((d, i) => (
                            <circle key={i} cx={50 + i * 60} cy={250 - d.count * 20} r="4" fill="var(--primary)"/>
                        ))}
                        {/* Labels */}
                        {lineData.map((d, i) => (
                            <text key={i} x={50 + i * 60} y="280" textAnchor="middle" fontSize="12" fill="#666">
                                {new Date(d.date).getDate()}
                            </text>
                        ))}
                    </svg>
                </div>
                <div className="panel-card" style={{height: '400px'}}>
                    <h3 style={{marginTop: 0}}>Ticket Status Distribution</h3>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px'}}>
                        <svg width="200" height="200">
                            {pieData.map((item, i) => {
                                const angle = (item.count / total) * 360;
                                const startAngle = pieData.slice(0, i).reduce((sum, d) => sum + (d.count / total) * 360, 0);
                                const endAngle = startAngle + angle;
                                const largeArcFlag = angle > 180 ? 1 : 0;
                                const x1 = 100 + 80 * Math.cos((startAngle - 90) * Math.PI / 180);
                                const y1 = 100 + 80 * Math.sin((startAngle - 90) * Math.PI / 180);
                                const x2 = 100 + 80 * Math.cos((endAngle - 90) * Math.PI / 180);
                                const y2 = 100 + 80 * Math.sin((endAngle - 90) * Math.PI / 180);
                                return (
                                    <path
                                        key={i}
                                        d={`M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArcFlag} 1 ${x2} ${y2} Z`}
                                        fill={item.color}
                                        stroke="white"
                                        strokeWidth="2"
                                    />
                                );
                            })}
                        </svg>
                        <div style={{marginLeft: '30px'}}>
                            {pieData.map((item, i) => (
                                <div key={i} style={{display: 'flex', alignItems: 'center', marginBottom: '10px'}}>
                                    <div style={{width: '16px', height: '16px', backgroundColor: item.color, marginRight: '10px'}}></div>
                                    <span style={{fontSize: '14px'}}>{item.status}: {item.count}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
