import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import DashboardCard from "../components/cards/DashboardCard";
import RecentOrders from "../components/tables/RecentOrders";

import {
  FaBoxOpen,
  FaExclamationTriangle,
  FaTimesCircle,
  FaDatabase,
} from "react-icons/fa";

function Dashboard() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    lowStockProducts: 0,
    outOfStockProducts: 0,
    recentProducts: [],
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/products/dashboard"
      );

      setStats(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="flex-grow-1">
        <Navbar />

        <div className="container-fluid mt-4">

          <div className="row">

            <DashboardCard
              title="Total Products"
              value={stats.totalProducts}
              color="#0d6efd"
              icon={<FaBoxOpen />}
            />

            <DashboardCard
              title="Low Stock"
              value={stats.lowStockProducts}
              color="#ffc107"
              icon={<FaExclamationTriangle />}
            />

            <DashboardCard
              title="Out Of Stock"
              value={stats.outOfStockProducts}
              color="#dc3545"
              icon={<FaTimesCircle />}
            />

            <DashboardCard
              title="Database"
              value="MongoDB"
              color="#198754"
              icon={<FaDatabase />}
            />

          </div>

          <RecentOrders />

        </div>
      </div>
    </div>
  );
}

export default Dashboard;