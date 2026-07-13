const Ticket = require("../models/Ticket");
const Employee = require("../models/Employee");
const mongoose = require("mongoose");

// =========================
// Admin - Get All Tickets
// =========================
const getAllTickets = async (req, res) => {
  try {

    const tickets = await Ticket.find()
      .populate("assignedTo", "name email department");

    return res.status(200).json({
      success: true,
      tickets
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }
};

// =========================
// Admin - Create Ticket
// =========================
const createTicket = async (req, res) => {

  try {

    const {
      title,
      description,
      priority,
      assignedTo
    } = req.body;

    if (!title || !description || !priority || !assignedTo) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    if (!["Low", "Medium", "High"].includes(priority)) {
      return res.status(400).json({
        success: false,
        message: "Invalid priority"
      });
    }

    if (!mongoose.Types.ObjectId.isValid(assignedTo)) {
      return res.status(400).json({
        success: false,
        message: "Invalid employee id"
      });
    }

    const employee = await Employee.findById(assignedTo);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found"
      });
    }

    const ticket = await Ticket.create({
      title,
      description,
      priority,
      assignedTo
    });

    return res.status(201).json({
      success: true,
      ticket
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};

// =========================
// Admin - Assign/Reassign Ticket
// =========================
const assignTicket = async (req, res) => {

  try {

    const { id } = req.params;
    const { assignedTo } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket id"
      });
    }

    if (!mongoose.Types.ObjectId.isValid(assignedTo)) {
      return res.status(400).json({
        success: false,
        message: "Invalid employee id"
      });
    }

    const ticket = await Ticket.findById(id);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found"
      });
    }

    const employee = await Employee.findById(assignedTo);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found"
      });
    }

    ticket.assignedTo = assignedTo;

    await ticket.save();

    return res.status(200).json({
      success: true,
      message: "Ticket assigned successfully",
      ticket
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};

// =========================
// Admin - Delete Ticket
// =========================
const deleteTicket = async (req, res) => {

  try {

    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {

      return res.status(400).json({
        success: false,
        message: "Invalid ticket id"
      });

    }

    const deleted = await Ticket.findByIdAndDelete(id);

    if (!deleted) {

      return res.status(404).json({
        success: false,
        message: "Ticket not found"
      });

    }

    return res.status(200).json({
      success: true,
      message: "Ticket deleted successfully"
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};

// =========================
// Employee - Get Assigned Tickets
// =========================
const getAssignedTickets = async (req, res) => {

  try {
    console.log("user", req.user);
    const tickets = await Ticket.find({
      assignedTo: req.user.id
    }).populate("assignedTo", "name email department");

    return res.status(200).json({
      success: true,
      tickets
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};

// =========================
// Employee - Update Status
// =========================
const updateTicketStatus = async (req, res) => {

  try {

    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket id"
      });
    }

    if (!["Open", "InProgress", "Resolved"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status"
      });
    }

    const ticket = await Ticket.findOne({
      _id: id,
      assignedTo: req.user.id
    });

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found"
      });
    }

    ticket.status = status;

    await ticket.save();

    return res.status(200).json({
      success: true,
      message: "Status updated successfully",
      ticket
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};

module.exports = {
  getAllTickets,
  createTicket,
  assignTicket,
  deleteTicket,
  getAssignedTickets,
  updateTicketStatus
};