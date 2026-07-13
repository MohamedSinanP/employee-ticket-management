import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";

import {
  getAllTickets,
  createTicket,
  assignTicket,
  deleteTicket,
} from "../api/ticket";

import TicketTable from "../components/TicketTable";
import Pagination from "../components/Pagination";
import TicketModal from "../components/TicketModal";
function AdminTicket() {
  const [tickets, setTickets] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const ticketsPerPage = 10;

  const [modalOpen, setModalOpen] = useState(false);

  const [modalType, setModalType] = useState("");

  const [selectedTicket, setSelectedTicket] = useState(null);

  // Employee List
  // (Later this can come from API)

  const [employees, setEmployees] = useState([]);

  //=========================
  // Load Tickets
  //=========================

  const openModal = (type, ticket = null) => {
    setModalType(type);
    setSelectedTicket(ticket);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalType("");
    setSelectedTicket(null);
  };

  const loadTickets = async () => {
    try {
      setLoading(true);

      const data = await getAllTickets();
      setTickets(data.tickets);
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to fetch tickets.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTickets();
  }, []);

  //=========================
  // Search
  //=========================

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const keyword = search.toLowerCase();

      return (
        ticket.title?.toLowerCase().includes(keyword) ||
        ticket.status?.toLowerCase().includes(keyword) ||
        ticket.priority?.toLowerCase().includes(keyword) ||
        ticket.assignedTo?.name?.toLowerCase().includes(keyword)
      );
    });
  }, [tickets, search]);

  //=========================
  // Pagination
  //=========================

  const totalPages = Math.ceil(filteredTickets.length / ticketsPerPage);

  const paginatedTickets = filteredTickets.slice(
    (currentPage - 1) * ticketsPerPage,
    currentPage * ticketsPerPage,
  );

  //=========================
  // Create Ticket
  //=========================

  const handleCreateTicket = async (ticketData) => {
    try {
      await createTicket(ticketData);

      toast.success("Ticket created successfully.");

      closeModal();

      loadTickets();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create ticket.");
    }
  };

  //=========================
  // Assign Ticket
  //=========================

  const handleAssignTicket = async (employeeId) => {
    try {
      await assignTicket(selectedTicket._id, employeeId);

      toast.success("Ticket assigned.");

      setShowAssignModal(false);

      loadTickets();
    } catch (error) {
      toast.error(error.response?.data?.message || "Assignment failed.");
    }
  };

  //=========================
  // Delete Ticket
  //=========================

  const handleDeleteTicket = async () => {
    try {
      await deleteTicket(selectedTicket._id);

      toast.success("Ticket deleted.");

      closeModal();

      loadTickets();
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed.");
    }
  };

  const openAssignModal = (ticket) => {
    openModal("assign", ticket);
  };

  const openDeleteModal = (ticket) => {
    openModal("delete", ticket);
  };

  return (
    <>
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="mx-auto max-w-7xl rounded-xl bg-white shadow-md">
          {/* Header */}
          <div className="flex flex-col items-start justify-between gap-4 border-b p-6 md:flex-row md:items-center">
            <div>
              <h1 className="text-3xl font-bold text-black">
                Ticket Management
              </h1>

              <p className="mt-1 text-gray-500">
                Create, assign and manage support tickets.
              </p>
            </div>

            <button
              onClick={() => openModal("create")}
              className="rounded-lg bg-black px-5 py-3 font-semibold text-white transition hover:bg-gray-800"
            >
              + Create Ticket
            </button>
          </div>

          {/* Search */}
          <div className="border-b p-6">
            <input
              type="text"
              placeholder="Search by title, status, priority or employee..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-black"
            />
          </div>

          {/* Table */}
          <div className="p-6">
            {loading ? (
              <div className="py-20 text-center text-gray-500">
                Loading tickets...
              </div>
            ) : filteredTickets.length === 0 ? (
              <div className="rounded-lg border border-dashed border-gray-300 py-20 text-center">
                <h2 className="text-xl font-semibold">No Tickets Found</h2>

                <p className="mt-2 text-gray-500">
                  Try changing your search or create a new ticket.
                </p>
              </div>
            ) : (
              <>
                <TicketTable
                  tickets={paginatedTickets}
                  role="Admin"
                  onAssign={(ticket) => openModal("assign", ticket)}
                  onDelete={(ticket) => openModal("delete", ticket)}
                />

                <div className="mt-6">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      <TicketModal
        isOpen={modalOpen}
        action={modalType}
        ticket={selectedTicket}
        onClose={closeModal}
        onSubmit={(data) => {
          switch (modalType) {
            case "create":
              handleCreateTicket(data);
              break;

            case "assign":
              handleAssignTicket(data);
              break;

            case "delete":
              handleDeleteTicket();
              break;

            default:
              break;
          }
        }}
      />{" "}
    </>
  );
}

export default AdminTicket;
