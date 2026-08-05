import { useState, useEffect } from "react";
import axios from "axios";

import {
  FaBell,
  FaUserCircle,
  FaSearch,
  FaSignOutAlt,
  FaCog,
  FaBoxOpen,
  FaShoppingCart,
  FaExclamationTriangle,
  FaUsers,
  FaTruck,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  // ===============================
  // States
  // ===============================

  const [showProfile, setShowProfile] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showSearch, setShowSearch] = useState(false);
  const [loadingSearch, setLoadingSearch] = useState(false);

  const notifications = [
    {
      icon: <FaBoxOpen className="text-success" />,
      title: "Product Added",
      message: "Samsung TV added successfully",
    },
    {
      icon: <FaShoppingCart className="text-primary" />,
      title: "New Order",
      message: "Order #1045 received",
    },
    {
      icon: <FaExclamationTriangle className="text-danger" />,
      title: "Low Stock",
      message: "Wireless Mouse only 2 left",
    },
  ];

  // ===============================
  // Logout
  // ===============================

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // ===============================
  // Global Search API
  // ===============================

  const fetchSearch = async (keyword) => {
    if (!keyword.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      setLoadingSearch(true);

      const res = await axios.get(
        `http://localhost:5000/api/search?q=${keyword}`
      );

      setSearchResults(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingSearch(false);
    }
  };

  // ===============================
  // Debounce Search
  // ===============================

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchSearch(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  // ===============================
  // Result Icons
  // ===============================

  const getIcon = (type) => {
    switch (type) {
      case "product":
        return <FaBoxOpen className="text-primary" />;
      case "customer":
        return <FaUsers className="text-success" />;
      case "supplier":
        return <FaTruck className="text-warning" />;
      case "order":
        return <FaShoppingCart className="text-danger" />;
      default:
        return <FaSearch />;
    }
  };

  return (
    <nav className="navbar navbar-light bg-white shadow-sm px-4 py-3">
      <h4 className="mb-0 fw-bold">Dashboard</h4>

      <div className="d-flex align-items-center position-relative">
        {/* =========================
            Global Search
        ========================== */}
        <div
          className="position-relative me-3"
          style={{ width: "300px" }}
        >
          <div className="input-group">
            <span className="input-group-text">
              <FaSearch />
            </span>

            <input
              type="text"
              className="form-control"
              placeholder="Search Products, Customers..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setShowSearch(true);
              }}
              onFocus={() => setShowSearch(true)}
            />
          </div>

          {showSearch && (
            <div
              className="card shadow position-absolute mt-1"
              style={{
                width: "100%",
                maxHeight: "350px",
                overflowY: "auto",
                zIndex: 999,
              }}
            >
              <div className="card-body p-2">
                {loadingSearch && (
                  <div className="text-center py-3">Searching...</div>
                )}

                {!loadingSearch &&
                  searchResults.length === 0 &&
                  search !== "" && (
                    <div className="text-center text-muted py-3">
                      No Results Found
                    </div>
                  )}

                {!loadingSearch &&
                  searchResults.map((item) => (
                    <div
                      key={item._id}
                      className="d-flex align-items-center p-2 rounded"
                      style={{ cursor: "pointer" }}
                      onClick={() => {
                        setShowSearch(false);
                        setSearch("");

                        switch (item.type) {
                          case "product":
                            navigate("/products");
                            break;
                          case "customer":
                            navigate("/customers");
                            break;
                          case "supplier":
                            navigate("/suppliers");
                            break;
                          case "order":
                            navigate("/orders");
                            break;
                          default:
                            break;
                        }
                      }}
                    >
                      <div className="me-3 fs-5">{getIcon(item.type)}</div>

                      <div>
                        <strong>{item.title}</strong>
                        <br />
                        <small className="text-muted">{item.subtitle}</small>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>

        {/* =========================
            Notifications
        ========================== */}
        <div className="position-relative me-3">
          <button
            className="btn btn-light position-relative"
            onClick={() => {
              setShowNotification(!showNotification);
              setShowProfile(false);
              setShowSearch(false);
            }}
          >
            <FaBell size={18} />
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {notifications.length}
            </span>
          </button>

          {showNotification && (
            <div
              className="card shadow position-absolute"
              style={{
                width: "320px",
                right: 0,
                top: "50px",
                zIndex: 999,
              }}
            >
              <div className="card-header fw-bold">Notifications</div>

              <div
                className="card-body"
                style={{ maxHeight: "300px", overflowY: "auto" }}
              >
                {notifications.map((item, index) => (
                  <div key={index} className="d-flex mb-3">
                    <div className="me-3 fs-5">{item.icon}</div>
                    <div>
                      <strong>{item.title}</strong>
                      <br />
                      <small className="text-muted">{item.message}</small>
                    </div>
                  </div>
                ))}

                <hr />

                <button
                  className="btn btn-primary w-100"
                  onClick={() => {
                    setShowNotification(false);
                    navigate("/stock-history");
                  }}
                >
                  View All
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ==========================
            Profile
        ========================== */}
        <div className="position-relative me-3">
          <FaUserCircle
            size={38}
            style={{ cursor: "pointer" }}
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotification(false);
              setShowSearch(false);
            }}
          />

          {showProfile && (
            <div
              className="card shadow position-absolute"
              style={{
                width: "260px",
                right: 0,
                top: "50px",
                zIndex: 999,
              }}
            >
              <div className="card-body">
                <div className="text-center">
                  <FaUserCircle size={65} className="text-primary mb-2" />
                  <h5 className="mb-0">Arham Khan</h5>
                  <small className="text-muted">admin@gmail.com</small>
                  <br />
                  <span className="badge bg-success mt-2">Administrator</span>
                </div>

                <hr />

                <button
                  className="btn btn-light w-100 text-start mb-2"
                  onClick={() => {
                    setShowProfile(false);
                    navigate("/settings");
                  }}
                >
                  <FaCog className="me-2" />
                  Settings
                </button>

                <button
                  className="btn btn-danger w-100"
                  onClick={handleLogout}
                >
                  <FaSignOutAlt className="me-2" />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Logout (optional – you already have one inside the profile dropdown) */}
        <button className="btn btn-danger" onClick={handleLogout}>
          <FaSignOutAlt className="me-2" />
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;