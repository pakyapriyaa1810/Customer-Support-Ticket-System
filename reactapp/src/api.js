const API_BASE = 'http://localhost:8080/api';

export const getTickets = async () => {
  const response = await fetch(`${API_BASE}/tickets`);
  return response.json();
};

export const createTicket = async (ticket) => {
  const response = await fetch(`${API_BASE}/tickets`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(ticket)
  });
  return response.json();
};

export const updateStatus = async (id, status) => {
  const response = await fetch(`${API_BASE}/tickets/${id}/status`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(status)
  });
  return response.json();
};

export const addComment = async (id, comment) => {
  const response = await fetch(`${API_BASE}/tickets/${id}/comment`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(comment)
  });
  return response.json();
};

export const deleteTicket = async (id) => {
  await fetch(`${API_BASE}/tickets/${id}`, { method: 'DELETE' });
};