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

import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const navClass = ({ isActive }) =>
    `nav-link ${
      isActive
        ? "bg-primary text-white rounded"
        : "text-white"
    }`;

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

        {/* Dashboard */}
        <li className="nav-item mb-2">
          <NavLink
            to="/dashboard"
            className={navClass}
          >
            <FaTachometerAlt className="me-2" />
            Dashboard
          </NavLink>
        </li>

        {/* Products */}
        <li className="nav-item mb-2">
          <NavLink
            to="/products"
            className={navClass}
          >
            <FaBoxOpen className="me-2" />
            Products
          </NavLink>
        </li>

        {/* Categories */}
        <li className="nav-item mb-2">
          <NavLink
            to="/categories"
            className={navClass}
          >
            <FaTags className="me-2" />
            Categories
          </NavLink>
        </li>

        {/* Suppliers */}
        <li className="nav-item mb-2">
          <NavLink
            to="/suppliers"
            className={navClass}
          >
            <FaTruck className="me-2" />
            Suppliers
          </NavLink>
        </li>

        {/* Customers */}
        <li className="nav-item mb-2">
          <NavLink
            to="/customers"
            className={navClass}
          >
            <FaUsers className="me-2" />
            Customers
          </NavLink>
        </li>

        {/* Orders */}
        <li className="nav-item mb-2">
          <NavLink
            to="/orders"
            className={navClass}
          >
            <FaShoppingCart className="me-2" />
            Orders
          </NavLink>
        </li>

        {/* Reports */}
        <li className="nav-item mb-2">
          <NavLink
            to="/reports"
            className={navClass}
          >
            <FaChartBar className="me-2" />
            Reports
          </NavLink>
        </li>

        {/* Settings */}
        <li className="nav-item mb-2">
          <NavLink
            to="/settings"
            className={navClass}
          >
            <FaCog className="me-2" />
            Settings
          </NavLink>
        </li>

        {/* Logout */}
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