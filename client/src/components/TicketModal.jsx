import { useEffect, useState } from "react";
import { getAllUsers } from "../api/auth";
import { toast } from "react-toastify";

function TicketModal({ isOpen, action, ticket, onClose, onSubmit }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Low",
    status: "Open",
    assignedTo: "",
  });
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    if (!isOpen) return;

    if (action === "create") {
      setForm({
        title: "",
        description: "",
        priority: "Low",
        status: "Open",
        assignedTo: "",
      });
    }

    if (action === "assign") {
      setForm((prev) => ({
        ...prev,
        assignedTo: ticket?.assignedTo?._id || "",
      }));
    }

    if (action === "update") {
      setForm((prev) => ({
        ...prev,
        status: ticket?.status || "Open",
      }));
    }
  }, [action, ticket, isOpen]);

  const loadEmployees = async () => {
    try {
      const response = await getAllUsers();
      console.log(response);
      setEmployees(response.users);
    } catch (error) {
      toast.error("Failed to load employees.");
    }
  };
  useEffect(() => {
    loadEmployees();
  }, []);

  if (!isOpen) return null;

  const handleSubmit = () => {
    switch (action) {
      case "create":
        onSubmit({
          title: form.title,
          description: form.description,
          priority: form.priority,
          status: form.status,
          assignedTo: form.assignedTo,
        });
        break;

      case "assign":
        onSubmit(form.assignedTo);
        break;

      case "update":
        onSubmit(form.status);
        break;

      case "delete":
        onSubmit();
        break;

      default:
        break;
    }
  };

  const titles = {
    create: "Create Ticket",
    assign: "Assign Ticket",
    update: "Update Ticket",
    delete: "Delete Ticket",
  };

  const buttonText = {
    create: "Create",
    assign: "Assign",
    update: "Update",
    delete: "Delete",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
        {/* Header */}

        <div className="border-b px-6 py-4">
          <h2 className="text-xl font-bold">{titles[action]}</h2>
        </div>

        {/* Body */}

        <div className="space-y-5 p-6">
          {action === "create" && (
            <>
              <input
                className="w-full rounded-lg border px-4 py-3"
                placeholder="Title"
                value={form.title}
                onChange={(e) =>
                  setForm({
                    ...form,
                    title: e.target.value,
                  })
                }
              />

              <textarea
                rows={4}
                className="w-full rounded-lg border px-4 py-3"
                placeholder="Description"
                value={form.description}
                onChange={(e) =>
                  setForm({
                    ...form,
                    description: e.target.value,
                  })
                }
              />

              <select
                className="w-full rounded-lg border px-4 py-3"
                value={form.priority}
                onChange={(e) =>
                  setForm({
                    ...form,
                    priority: e.target.value,
                  })
                }
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
              <select
                className="w-full rounded-lg border px-4 py-3"
                value={form.assignedTo}
                onChange={(e) =>
                  setForm({
                    ...form,
                    assignedTo: e.target.value,
                  })
                }
              >
                <option value="">Assign Employee (Optional)</option>

                {employees.map((employee) => (
                  <option key={employee.id} value={employee.id}>
                    {employee.name}
                  </option>
                ))}
              </select>
            </>
          )}

          {action === "assign" && (
            <select
              className="w-full rounded-lg border px-4 py-3"
              value={form.assignedTo}
              onChange={(e) =>
                setForm({
                  ...form,
                  assignedTo: e.target.value,
                })
              }
            >
              <option value="">Select Employee</option>

              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {employee.name}
                </option>
              ))}
            </select>
          )}

          {action === "update" && (
            <select
              className="w-full rounded-lg border px-4 py-3"
              value={form.status}
              onChange={(e) =>
                setForm({
                  ...form,
                  status: e.target.value,
                })
              }
            >
              <option>Open</option>
              <option>In Progress</option>
              <option>Resolved</option>
              <option>Closed</option>
            </select>
          )}

          {action === "delete" && (
            <div className="text-center">
              <h3 className="text-lg font-semibold">Delete this ticket?</h3>

              <p className="mt-2 text-gray-500">
                This action cannot be undone.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}

        <div className="flex justify-end gap-3 border-t px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-lg border border-black px-5 py-2 hover:bg-black hover:text-white"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className={`rounded-lg px-5 py-2 text-white ${
              action === "delete"
                ? "bg-red-600 hover:bg-red-700"
                : "bg-black hover:bg-gray-800"
            }`}
          >
            {buttonText[action]}
          </button>
        </div>
      </div>
    </div>
  );
}

export default TicketModal;
