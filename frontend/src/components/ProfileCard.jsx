import { useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function ProfileCard() {
  const { user, updateUserInContext } = useAuth();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setError("");
    if (!name.trim()) {
      setError("Name cannot be empty");
      return;
    }
    try {
      setSaving(true);
      const res = await api.put("/user/profile", { name });
      updateUserInContext(res.data);
      setEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <h5 className="card-title">Profile</h5>

        {!editing ? (
          <>
            <p className="mb-1"><strong>Name:</strong> {user?.name}</p>
            <p className="mb-2"><strong>Email:</strong> {user?.email}</p>
            <button className="btn btn-sm btn-outline-primary" onClick={() => setEditing(true)}>
              Edit Name
            </button>
          </>
        ) : (
          <form onSubmit={handleSave}>
            {error && <div className="alert alert-danger py-1">{error}</div>}
            <div className="mb-2">
              <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-sm btn-primary me-2" disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              onClick={() => {
                setEditing(false);
                setName(user?.name || "");
                setError("");
              }}
            >
              Cancel
            </button>
          </form>
        )}
      </div>
    </div>
  );
}