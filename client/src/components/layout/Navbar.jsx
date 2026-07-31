import {
  FaBell,
  FaUserCircle,
  FaSearch,
  FaSignOutAlt,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");

    alert("Logged Out Successfully");

    navigate("/");
  };

  return (
    <nav className="navbar navbar-light bg-white shadow-sm px-4 py-3">

      <h4 className="mb-0">
        Dashboard
      </h4>

      <div className="d-flex align-items-center">

        <div
          className="input-group me-3"
          style={{ width: "250px" }}
        >
          <span className="input-group-text">
            <FaSearch />
          </span>

          <input
            type="text"
            className="form-control"
            placeholder="Search..."
          />
        </div>

        <button className="btn btn-light me-2">
          <FaBell />
        </button>

        <FaUserCircle
          size={35}
          className="me-3"
        />

        <button
          className="btn btn-danger"
          onClick={handleLogout}
        >
          <FaSignOutAlt className="me-2" />
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;