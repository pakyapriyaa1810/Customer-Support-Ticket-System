import React from 'react';
import { Link } from 'react-router-dom';
import TicketList from '../components/TicketList';

export default function Home({ tickets }) {
    const openTickets = tickets.filter(t => t.status === "Open").length;
    const inProgressTickets = tickets.filter(t => t.status === "In-Progress").length;
    const resolvedTickets = tickets.filter(t => t.status === "Resolved").length;
    const closedTickets = tickets.filter(t => t.status === "Closed").length;

    return (
        <div>
            <h1 className='Page-header' style={{color: 'var(--violet-600)'}}>Welcome to Customer Support Ticket System!</h1>

         

            <div className="ticket-grid" style={{marginBottom: '30px', gridTemplateColumns: 'repeat(4, 1fr)', gap: '25px'}}>
                <div className="panel-card" style={{borderLeft: '5px solid var(--primary)'}}>
                    <div style={{fontSize: '1rem', color: 'var(--violet-600)'}}>Open Tickets</div>
                    <div style={{fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)'}}>{openTickets}</div>
                </div>
                <div className="panel-card" style={{borderLeft: '5px solid var(--warning)'}}>
                    <div style={{fontSize: '1rem', color: 'var(--violet-600)'}}>In Progress</div>
                    <div style={{fontSize: '2.5rem', fontWeight: 800, color: 'var(--warning)'}}>{inProgressTickets}</div>
                </div>
                <div className="panel-card" style={{borderLeft: '5px solid var(--success)'}}>

                    <div style={{fontSize: '1rem', color: 'var(--violet-600)'}}>Resolved Today </div>
                    <div style={{fontSize: '2.5rem', fontWeight: 800, color: 'var(--success)'}}>{resolvedTickets}</div>
                </div>
                <div className="panel-card" style={{borderLeft: '5px solid var(--info)'}}>
                    <div style={{fontSize: '1rem', color: 'var(--violet-600)'}}>Closed Tickets</div>
                    <div style={{fontSize: '2.5rem', fontWeight: 800, color: 'var(--info)'}}>{closedTickets}</div>
                </div>
            </div>

            <div className="panel-card">
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
                    <h3 style={{marginTop: 0, fontWeight: 700}}>Recent Tickets</h3>
                    <Link to="/tickets" className="btn-secondary" style={{padding: '8px 15px'}}>View All</Link>
                </div>
                
                <TicketList tickets={tickets.sort((a, b) => b.id - a.id).slice(0, 3)} isDashboard={true} /> 
            </div>

            <div style={{marginTop: '30px'}} className="ticket-grid" >
                <Link to="/analytics" className="panel-card" style={{textDecoration: 'none', textAlign: 'center'}}>
                    <h4 style={{marginTop: 0, color: 'var(--primary)'}}>Analytics Report</h4>
                    <p style={{color: 'var(--violet-600)', margin: 0}}>Review performance metrics</p>
                </Link>
                <Link to="/knowledge-base" className="panel-card" style={{textDecoration: 'none', textAlign: 'center'}}>
                    <h4 style={{marginTop: 0, color: 'var(--primary)'}}>Search Knowledge Base</h4>
                    <p style={{color: 'var(--violet-600)', margin: 0}}>Find solutions quickly</p>
                </Link>
            </div>
        </div>
    );
}

