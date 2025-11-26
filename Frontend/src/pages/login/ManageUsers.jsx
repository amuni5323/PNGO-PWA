import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "../../component/layout/Header";




const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("adminToken");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/admin/manage-users", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUsers(res.data);
      } catch (err) {
        console.error(err);
        alert(err.response?.data?.message || "Failed to load users");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [token]);

  const handleAddComment = async (id) => {
    const text = prompt("Enter comment for this user:");
    if (!text) return;
    try {
      await axios.post(`http://localhost:5000/api/admin/comment-user/${id}`, { text }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Comment added");
      // refresh list
      setUsers(users.map(u => u._id === id ? { ...u, comments: [...(u.comments||[]), { text, date: new Date() }] } : u));
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to add comment");
    }
  };

  return (
    <div>
      <Header />
      <div className="container py-4">
        <h3>Manage Users</h3>
        {loading ? (
          <div>Loading...</div>
        ) : (
          <div className="list-group">
            {users.length === 0 && <div className="text-muted">No data officers or reviewers found.</div>}
            {users.map(user => (
              <div key={user._id} className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <div><strong>{user.name}</strong> <span className="badge bg-secondary ms-2">{user.role}</span></div>
                  <div className="text-muted small">{user.email} • {user.phone || "—"}</div>
                  <div className="mt-2 small">
                    {user.comments && user.comments.length > 0 ? (
                      <details>
                        <summary className="small text-muted">Comments ({user.comments.length})</summary>
                        <ul className="small mt-2">
                          {user.comments.map((c, idx) => <li key={idx}>{c.text} <span className="text-muted">({new Date(c.date).toLocaleString()})</span></li>)}
                        </ul>
                      </details>
                    ) : (
                      <span className="text-muted small">No comments</span>
                    )}
                  </div>
                </div>

                <div>
                  <button className="btn btn-outline-primary btn-sm me-2" onClick={() => handleAddComment(user._id)}>Comment</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageUsers;
