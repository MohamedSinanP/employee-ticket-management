const express = require('express');
const verifyToken = require("../middlewares/auth");
const { isAdmin, isUser } = require("../middlewares/role");
const { getAllTickets, createTicket, assignTicket, deleteTicket, getAssignedTickets, updateTicketStatus } = require("../controller/ticket");


const router = express.Router();

// Admin
router.get(
  "/admin/tickets",
  verifyToken,
  isAdmin,
  getAllTickets
);

router.post(
  "/admin/tickets",
  verifyToken,
  isAdmin,
  createTicket
);

router.patch(
  "/admin/tickets/:id/assign",
  verifyToken,
  isAdmin,
  assignTicket
);

router.delete(
  "/admin/tickets/:id",
  verifyToken,
  isAdmin,
  deleteTicket
);

// Employee
router.get(
  "/employee/tickets",
  verifyToken,
  isUser,
  getAssignedTickets
);

router.patch(
  "/employee/tickets/:id/status",
  verifyToken,
  isUser,
  updateTicketStatus
);

module.exports = router;