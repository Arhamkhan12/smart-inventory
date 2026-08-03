import { useState } from "react";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

function Settings() {
  const [name, setName] = useState("Admin");

  const [email, setEmail] = useState("admin@gmail.com");

  const [password, setPassword] = useState("");

  const handleSave = () => {
    alert("Settings Updated Successfully");
  };

  return (
    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1">

        <Navbar />

        <div className="container-fluid p-4">

          <div className="card shadow">

            <div className="card-header bg-primary text-white">

              <h3 className="mb-0">
                Settings
              </h3>

            </div>

            <div className="card-body">

              <div className="text-center mb-4">

                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  alt="Profile"
                  width="120"
                />

                <h4 className="mt-3">
                  Admin Profile
                </h4>

              </div>

              <div className="mb-3">

                <label className="form-label">
                  Full Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  value={name}
                  onChange={(e)=>setName(e.target.value)}
                />

              </div>

              <div className="mb-3">

                <label className="form-label">
                  Email
                </label>

                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e)=>setEmail(e.target.value)}
                />

              </div>

              <div className="mb-4">

                <label className="form-label">
                  Change Password
                </label>

                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter New Password"
                  value={password}
                  onChange={(e)=>setPassword(e.target.value)}
                />

              </div>

              <button
                className="btn btn-success"
                onClick={handleSave}
              >
                Save Changes
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Settings;