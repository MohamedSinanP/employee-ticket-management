import api from "./api";

// =====================
// Admin APIs
// =====================

export const getAllTickets = async () => {
  const response = await api.get("/ticket/admin/tickets");

  return response.data;
};

export const createTicket = async (data) => {
  const response = await api.post(
    "/ticket/admin/tickets",
    data
  );

  return response.data;
};

export const assignTicket = async (ticketId, assignedTo) => {
  const response = await api.patch(
    `/ticket/admin/tickets/${ticketId}/assign`,
    {
      assignedTo,
    }
  );

  return response.data;
};

export const deleteTicket = async (ticketId) => {
  const response = await api.delete(
    `/ticket/admin/tickets/${ticketId}`
  );

  return response.data;
};

// =====================
// Employee APIs
// =====================

export const getAssignedTickets = async () => {
  const response = await api.get(
    "/ticket/employee/tickets"
  );

  return response.data;
};

export const updateTicketStatus = async (
  ticketId,
  status
) => {
  const response = await api.patch(
    `/ticket/employee/tickets/${ticketId}/status`,
    {
      status,
    }
  );

  return response.data;
};