import { useState, useEffect, useCallback } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import ProfileCard from "../components/ProfileCard";
import StatsCards from "../components/StatsCards";
import TaskTable from "../components/TaskTable";
import TaskFormModal from "../components/TaskFormModal";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (statusFilter) params.status = statusFilter;

      const res = await api.get("/tasks", { params });
      setTasks(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  // Debounce search so we're not hitting the API on every keystroke
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTasks();
    }, 350);
    return () => clearTimeout(timer);
  }, [fetchTasks]);

  const handleCreate = () => {
    setEditingTask(null);
    setShowModal(true);
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Delete failed");
    }
  };

  const handleModalSubmit = async (formData) => {
    try {
      if (editingTask) {
        const res = await api.put(`/tasks/${editingTask._id}`, formData);
        setTasks((prev) => prev.map((t) => (t._id === editingTask._id ? res.data : t)));
      } else {
        const res = await api.post("/tasks", formData);
        setTasks((prev) => [res.data, ...prev]);
      }
      setShowModal(false);
      setEditingTask(null);
    } catch (err) {
      setError(err.response?.data?.message || "Save failed");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container">
        <ProfileCard />

        {error && <div className="alert alert-danger">{error}</div>}

        <StatsCards tasks={tasks} />

        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
          <div className="d-flex gap-2 flex-grow-1" style={{ maxWidth: "500px" }}>
            <input
              type="text"
              className="form-control"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="form-select"
              style={{ maxWidth: "160px" }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
          <button className="btn btn-primary" onClick={handleCreate}>
            + Create Task
          </button>
        </div>

        {loading ? (
          <div className="d-flex justify-content-center my-4">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <TaskTable tasks={tasks} onEdit={handleEdit} onDelete={handleDelete} />
        )}
      </div>

      <TaskFormModal
        show={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingTask(null);
        }}
        onSubmit={handleModalSubmit}
        initialData={editingTask}
      />
    </div>
  );
}