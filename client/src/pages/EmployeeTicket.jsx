import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";

import { getAssignedTickets, updateTicketStatus } from "../api/ticket";

import TicketTable from "../components/TicketTable";
import Pagination from "../components/Pagination";
import TicketModal from "../components/TicketModal";

function EmployeeTicket() {
  const [tickets, setTickets] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const ticketsPerPage = 10;

  const [modalOpen, setModalOpen] = useState(false);

  const [selectedTicket, setSelectedTicket] = useState(null);

  // =========================
  // Load Assigned Tickets
  // =========================

  const loadTickets = async () => {
    try {
      setLoading(true);

      const data = await getAssignedTickets();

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

  // =========================
  // Search
  // =========================

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const keyword = search.toLowerCase();

      return (
        ticket.title?.toLowerCase().includes(keyword) ||
        ticket.status?.toLowerCase().includes(keyword) ||
        ticket.priority?.toLowerCase().includes(keyword)
      );
    });
  }, [tickets, search]);

  // =========================
  // Pagination
  // =========================

  const totalPages = Math.ceil(filteredTickets.length / ticketsPerPage);

  const paginatedTickets = filteredTickets.slice(
    (currentPage - 1) * ticketsPerPage,
    currentPage * ticketsPerPage,
  );

  // =========================
  // Open Update Modal
  // =========================

  const openUpdateModal = (ticket) => {
    setSelectedTicket(ticket);

    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);

    setSelectedTicket(null);
  };

  // =========================
  // Update Status
  // =========================

  const handleUpdateStatus = async (status) => {
    try {
      await updateTicketStatus(selectedTicket._id, status);

      toast.success("Ticket status updated.");

      closeModal();

      loadTickets();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update status.");
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="mx-auto max-w-7xl rounded-xl bg-white shadow-md">
          {/* Header */}

          <div className="border-b p-6">
            <h1 className="text-3xl font-bold text-black">My Tickets</h1>

            <p className="mt-1 text-gray-500">
              View and update assigned tickets.
            </p>
          </div>

          {/* Search */}

          <div className="border-b p-6">
            <input
              type="text"
              placeholder="Search tickets..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);

                setCurrentPage(1);
              }}
              className="
            w-full rounded-lg border
            border-gray-300 px-4 py-3
            outline-none
            focus:border-black
            "
            />
          </div>

          {/* Table */}

          <div className="p-6">
            {loading ? (
              <div className="py-20 text-center text-gray-500">
                Loading tickets...
              </div>
            ) : filteredTickets.length === 0 ? (
              <div
                className="
            rounded-lg border
            border-dashed
            border-gray-300
            py-20 text-center
            "
              >
                <h2 className="text-xl font-semibold">No Assigned Tickets</h2>

                <p className="mt-2 text-gray-500">
                  You don't have any assigned tickets.
                </p>
              </div>
            ) : (
              <>
                <TicketTable
                  tickets={paginatedTickets}
                  role="User"
                  onUpdate={openUpdateModal}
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
        action="update"
        ticket={selectedTicket}
        onClose={closeModal}
        onSubmit={handleUpdateStatus}
      />
    </>
  );
}

export default EmployeeTicket;
