import {
  FaTachometerAlt,
  FaBoxOpen,
  FaTags,
  FaTruck,
  FaUsers,
  FaShoppingCart,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

import { Link, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div
      className="bg-dark text-white p-3"
      style={{
        width: "250px",
        minHeight: "100vh",
      }}
    >
      <h3 className="text-center mb-4">
        Smart Inventory
      </h3>

      <ul className="nav flex-column">

        <li className="nav-item mb-2">
          <Link to="/dashboard" className="nav-link text-white">
            <FaTachometerAlt className="me-2" />
            Dashboard
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link to="/products" className="nav-link text-white">
            <FaBoxOpen className="me-2" />
            Products
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link to="/orders" className="nav-link text-white">
            <FaShoppingCart className="me-2" />
            Orders
          </Link>
        </li>

        <li className="nav-item mb-2">
          <a href="#" className="nav-link text-white">
            <FaUsers className="me-2" />
            Customers
          </a>
        </li>

        <li className="nav-item mb-2">
          <a href="#" className="nav-link text-white">
            <FaTruck className="me-2" />
            Suppliers
          </a>
        </li>

        <li className="nav-item mb-2">
          <a href="#" className="nav-link text-white">
            <FaTags className="me-2" />
            Categories
          </a>
        </li>

        <li className="nav-item mb-2">
          <a href="#" className="nav-link text-white">
            <FaChartBar className="me-2" />
            Reports
          </a>
        </li>

        <li className="nav-item mb-2">
          <a href="#" className="nav-link text-white">
            <FaCog className="me-2" />
            Settings
          </a>
        </li>

        <li className="nav-item mt-4">
          <button
            className="btn btn-danger w-100"
            onClick={handleLogout}
          >
            <FaSignOutAlt className="me-2" />
            Logout
          </button>
        </li>

      </ul>
    </div>
  );
}

export default Sidebar;