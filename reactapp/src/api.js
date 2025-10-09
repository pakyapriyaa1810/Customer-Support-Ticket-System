import axios from "axios";

const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8080/api/tickets";

// Configure axios defaults
axios.defaults.headers.common['Content-Type'] = 'application/json';
axios.defaults.timeout = 10000;

// Add request interceptor for error handling
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// GET all tickets
export const getTickets = async () => {
  try {
    const res = await axios.get(BASE_URL);
    return res.data;
  } catch (error) {
    throw new Error(`Failed to fetch tickets: ${error.message}`);
  }
};

// GET single ticket by ID
export const getTicketById = async (id) => {
  try {
    const res = await axios.get(`${BASE_URL}/${id}`);
    return res.data;
  } catch (error) {
    throw new Error(`Failed to fetch ticket: ${error.message}`);
  }
};

// POST create new ticket
export const createTicket = async (ticket) => {
  try {
    const res = await axios.post(BASE_URL, ticket);
    return res.data;
  } catch (error) {
    throw new Error(`Failed to create ticket: ${error.message}`);
  }
};

// PUT update entire ticket
export const updateTicket = async (id, ticket) => {
  try {
    const res = await axios.put(`${BASE_URL}/${id}`, ticket);
    return res.data;
  } catch (error) {
    throw new Error(`Failed to update ticket: ${error.message}`);
  }
};

// PUT update ticket status only
export const updateStatus = async (id, status) => {
  try {
    const res = await axios.put(`${BASE_URL}/${id}/status`, JSON.stringify(status));
    return res.data;
  } catch (error) {
    throw new Error(`Failed to update status: ${error.message}`);
  }
};

// POST add comment to ticket
export const addComment = async (id, comment) => {
  try {
    const res = await axios.post(`${BASE_URL}/${id}/comment`, JSON.stringify(comment));
    return res.data;
  } catch (error) {
    throw new Error(`Failed to add comment: ${error.message}`);
  }
};

// DELETE ticket
export const deleteTicket = async (id) => {
  try {
    await axios.delete(`${BASE_URL}/${id}`);
  } catch (error) {
    throw new Error(`Failed to delete ticket: ${error.message}`);
  }
};

// Test backend connectivity
export const testConnection = async () => {
  try {
    const res = await axios.get(`${BASE_URL}`);
    return { success: true, data: res.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
