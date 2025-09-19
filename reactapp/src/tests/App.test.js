// src/tests/App.test.js
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import App from "../App";
import * as api from "../api";
import { BrowserRouter as Router } from "react-router-dom";
import "@testing-library/jest-dom"

// Mock API functions
jest.mock("../api");

const mockTickets = [
  {
    id: 1,
    title: "Login Issue",
    description: "Cannot log into system",
    category: "Access",
    status: "OPEN",
    comments: ["Please fix this"]
  },
  {
    id: 2,
    title: "Bug in UI",
    description: "Form validation is broken",
    category: "Bug",
    status: "IN_PROGRESS",
    comments: []
  }
];

beforeEach(() => {
  api.getTickets.mockResolvedValue([...mockTickets]);
  api.createTicket.mockResolvedValue({});
  api.updateStatus.mockResolvedValue({});
  api.addComment.mockResolvedValue({});
  api.deleteTicket.mockResolvedValue({});
  window.prompt = jest.fn().mockReturnValue("Adding a comment");
  window.confirm = jest.fn().mockReturnValue(true);
});

test("React_APIIntegration_TestingAndAPIDocumentation_ticketsRenderOnTicketsPage", async () => {
  render(<App />);
  fireEvent.click(screen.getByRole("link", { name: /Tickets/i }));

  await waitFor(() => {
    expect(screen.getByText("Login Issue")).toBeInTheDocument();
    expect(screen.getByText("Bug in UI")).toBeInTheDocument();
  });
});

test("React_APIIntegration_TestingAndAPIDocumentation_commentsRenderForTicket", async () => {
  render(<App />);
  fireEvent.click(screen.getByRole("link", { name: /Tickets/i }));
  await waitFor(() => expect(screen.getByText("Please fix this")).toBeInTheDocument());
});

test("React_APIIntegration_TestingAndAPIDocumentation_markInProgressUpdatesStatus", async () => {
  render(<App />);
  fireEvent.click(screen.getByRole("link", { name: /Tickets/i }));
  await waitFor(() => fireEvent.click(screen.getAllByText(/Mark In Progress/i)[0]));
  await waitFor(() => expect(api.updateStatus).toHaveBeenCalledWith(1, "IN_PROGRESS"));
});

test("React_APIIntegration_TestingAndAPIDocumentation_closeTicketUpdatesStatus", async () => {
  render(<App />);
  fireEvent.click(screen.getByRole("link", { name: /Tickets/i }));
  await waitFor(() => fireEvent.click(screen.getAllByText(/Close/i)[0]));
  await waitFor(() => expect(api.updateStatus).toHaveBeenCalledWith(1, "CLOSED"));
});

test("React_APIIntegration_TestingAndAPIDocumentation_addCommentTriggersAPI", async () => {
  render(<App />);
  fireEvent.click(screen.getByRole("link", { name: /Tickets/i }));
  await waitFor(() => fireEvent.click(screen.getAllByText(/Add Comment/i)[0]));
  await waitFor(() => expect(api.addComment).toHaveBeenCalledWith(1, "Adding a comment"));
});

test("React_APIIntegration_TestingAndAPIDocumentation_deleteTicketTriggersAPI", async () => {
  render(<App />);
  fireEvent.click(screen.getByRole("link", { name: /Tickets/i }));
  await waitFor(() => fireEvent.click(screen.getAllByText(/Delete/i)[0]));
  await waitFor(() => expect(api.deleteTicket).toHaveBeenCalledWith(1));
});

test("React_BuildUIComponents_createTicketFormClearsAfterSubmit", async () => {
  render(<App />);
  fireEvent.click(screen.getByRole("link", { name: /Create Ticket/i }));

  fireEvent.change(screen.getByPlaceholderText("Title"), { target: { value: "Clear Test" } });
  fireEvent.change(screen.getByPlaceholderText("Category"), { target: { value: "Test" } });
  fireEvent.change(screen.getByPlaceholderText("Description"), { target: { value: "Clear Desc" } });

  fireEvent.click(screen.getByRole("button", { name: /Submit/i }));

  await waitFor(() => {
    expect(api.createTicket).toHaveBeenCalled();
    expect(screen.getByPlaceholderText("Title").value).toBe("");
  });
});


test("React_BuildUIComponents_navbarTitleIsCorrect", () => {
  render(<App />);
  expect(screen.getByText("Support Desk")).toBeInTheDocument();
});

test("React_BuildUIComponents_ticketListHeaderRenders", async () => {
  render(<App />);
  fireEvent.click(screen.getByRole("link", { name: /Tickets/i }));
  await waitFor(() => expect(screen.getByText(/All Tickets/i)).toBeInTheDocument());
});


test("React_BuildUIComponents_formFieldsAreRequired", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("link", { name: /Create Ticket/i }));
  expect(screen.getByPlaceholderText("Title")).toBeRequired();
  expect(screen.getByPlaceholderText("Category")).toBeRequired();
  expect(screen.getByPlaceholderText("Description")).toBeRequired();
});
