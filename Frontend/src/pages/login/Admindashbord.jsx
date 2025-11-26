import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../component/layout/Header";



const AdminDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  return (
    <div>
      <Header />
      <div className="container py-5">
        <div className="card shadow p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="mb-0">Admin Dashboard</h2>
            <div>
              {/* <button className="btn btn-outline-primary me-2" onClick={() => navigate("/admin/manage-users")}>
                Manage Users
              </button> */}
              <button className="btn btn-danger" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>

          <div className="row">
            <div className="col-md-4 mb-3">
              <div className="card p-3 text-center shadow-sm">
                <h5>Manage Users</h5>
                <button className="btn btn-primary mt-2" onClick={() => navigate("/admin/manage-users")}>View</button>
              </div>
            </div>

            <div className="col-md-4 mb-3">
              <div className="card p-3 text-center shadow-sm">
                <h5>Manage Projects</h5>
                <button className="btn btn-primary mt-2">Open</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
