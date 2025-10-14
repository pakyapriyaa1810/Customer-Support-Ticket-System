import axios from "axios";

const BASE_URL = process.env.REACT_APP_API_URL || "https://8080-adceebcbeffffafdecddbafcaaedcbacadaffcdbc.premiumproject.examly.io/api";

// Configure axios defaults
axios.defaults.headers.common["Content-Type"] = "application/json";
axios.defaults.timeout = 10000;

// Add response interceptor for error handling
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Auth APIs
export const login = async (credentials) => {
  try {
    const res = await axios.post(`${BASE_URL}/auth/login`, credentials);
    return res.data;
  } catch (error) {
    throw new Error(`Login failed: ${error.message}`);
  }
};

export const register = async (userData) => {
  try {
    const res = await axios.post(`${BASE_URL}/auth/register`, userData);
    return res.data;
  } catch (error) {
    throw new Error(`Registration failed: ${error.message}`);
  }
};

// ✅ GET all tickets
export const getTickets = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/tickets`);
    return res.data;
  } catch (error) {
    throw new Error(`Failed to fetch tickets: ${error.message}`);
  }
};

// ✅ GET single ticket by ID
export const getTicketById = async (id) => {
  try {
    const res = await axios.get(`${BASE_URL}/tickets/${id}`);
    return res.data;
  } catch (error) {
    throw new Error(`Failed to fetch ticket: ${error.message}`);
  }
};

// ✅ POST create new ticket
export const createTicket = async (ticket) => {
  try {
    const res = await axios.post(`${BASE_URL}/tickets`, ticket);
    return res.data;
  } catch (error) {
    throw new Error(`Failed to create ticket: ${error.message}`);
  }
};

// ✅ PUT update entire ticket
export const updateTicket = async (id, ticket) => {
  try {
    const res = await axios.put(`${BASE_URL}/tickets/${id}`, ticket);
    return res.data;
  } catch (error) {
    throw new Error(`Failed to update ticket: ${error.message}`);
  }
};

// ✅ PUT update ticket status only
export const updateStatus = async (id, status) => {
  try {
    const res = await axios.put(`${BASE_URL}/tickets/${id}/status`, { status });
    return res.data;
  } catch (error) {
    throw new Error(`Failed to update status: ${error.message}`);
  }
};

// ✅ POST add comment to ticket
export const addComment = async (id, comment) => {
  try {
    const res = await axios.post(`${BASE_URL}/tickets/${id}/comment`, { comment });
    return res.data;
  } catch (error) {
    throw new Error(`Failed to add comment: ${error.message}`);
  }
};

// ✅ DELETE ticket
export const deleteTicket = async (id) => {
  try {
    await axios.delete(`${BASE_URL}/tickets/${id}`);
  } catch (error) {
    throw new Error(`Failed to delete ticket: ${error.message}`);
  }
};

// ✅ Test backend connectivity
export const testConnection = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/tickets`);
    return { success: true, data: res.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ✅ GET analytics data
export const getAnalytics = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/tickets/analytics`);
    return res.data;
  } catch (error) {
    throw new Error(`Failed to fetch analytics: ${error.message}`);
  }
};

// Token management
export const setAuthToken = (token) => {
  if (token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete axios.defaults.headers.common['Authorization'];
  }
};