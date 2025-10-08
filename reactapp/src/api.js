import axios from "axios";

const BASE_URL = "http://localhost:8080/api/tickets";

export const getTickets = async () => {
  const res = await axios.get(BASE_URL);
  return res.data;
};

export const createTicket = async (ticket) => {
  const res = await axios.post(BASE_URL, ticket);
  return res.data;
};

export const updateStatus = async (id, status) => {
  const res = await axios.put(`${BASE_URL}/${id}/status`, status, {
    headers: { "Content-Type": "application/json" },
  });
  return res.data;
};

export const addComment = async (id, comment) => {
  const res = await axios.post(`${BASE_URL}/${id}/comment`, comment, {
    headers: { "Content-Type": "application/json" },
  });
  return res.data;
};

export const deleteTicket = async (id) => {
  await axios.delete(`${BASE_URL}/${id}`);
};
