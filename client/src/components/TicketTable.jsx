function TicketTable({ tickets, role, onAssign, onDelete, onUpdate }) {
  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case "open":
        return "bg-yellow-100 text-yellow-800";

      case "in progress":
        return "bg-blue-100 text-blue-800";

      case "resolved":
        return "bg-green-100 text-green-800";

      case "closed":
        return "bg-gray-200 text-gray-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getPriorityClass = (priority) => {
    switch (priority?.toLowerCase()) {
      case "high":
        return "bg-red-100 text-red-700";

      case "medium":
        return "bg-orange-100 text-orange-700";

      case "low":
        return "bg-green-100 text-green-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="min-w-full">
        <thead className="bg-black text-white">
          <tr>
            <th className="px-5 py-4 text-left">Title</th>

            <th className="px-5 py-4 text-left">Priority</th>

            <th className="px-5 py-4 text-left">Status</th>

            <th className="px-5 py-4 text-left">Assigned To</th>

            <th className="px-5 py-4 text-left">Created</th>

            <th className="px-5 py-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {tickets.length === 0 ? (
            <tr>
              <td colSpan={6} className="py-10 text-center text-gray-500">
                No tickets available.
              </td>
            </tr>
          ) : (
            tickets.map((ticket) => (
              <tr key={ticket._id} className="border-t hover:bg-gray-50">
                {/* Title */}

                <td className="px-5 py-4">
                  <div className="font-semibold">{ticket.title}</div>

                  <div className="mt-1 text-sm text-gray-500 line-clamp-2">
                    {ticket.description}
                  </div>
                </td>

                {/* Priority */}

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-sm font-medium ${getPriorityClass(
                      ticket.priority,
                    )}`}
                  >
                    {ticket.priority}
                  </span>
                </td>

                {/* Status */}

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-sm font-medium ${getStatusClass(
                      ticket.status,
                    )}`}
                  >
                    {ticket.status}
                  </span>
                </td>

                {/* Assigned */}

                <td className="px-5 py-4">
                  {ticket.assignedTo?.name || (
                    <span className="text-gray-400">Unassigned</span>
                  )}
                </td>

                {/* Created */}

                <td className="px-5 py-4 text-gray-600">
                  {new Date(ticket.createdAt).toLocaleDateString()}
                </td>

                {/* Actions */}

                <td className="px-5 py-4">
                  {role === "admin" && (
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => onAssign(ticket)}
                        className="rounded bg-black px-4 py-2 text-sm text-white transition hover:bg-gray-800"
                      >
                        Assign
                      </button>

                      <button
                        onClick={() => onDelete(ticket)}
                        className="rounded bg-red-600 px-4 py-2 text-sm text-white transition hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  )}

                  {role === "employee" && (
                    <div className="flex justify-center">
                      <button
                        onClick={() => onUpdate(ticket)}
                        className="rounded bg-black px-4 py-2 text-sm text-white transition hover:bg-gray-800"
                      >
                        Update
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TicketTable;
