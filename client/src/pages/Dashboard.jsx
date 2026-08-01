import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import DashboardCard from "../components/cards/DashboardCard";
import RecentOrders from "../components/tables/RecentOrders";
import AnalyticsChart from "../components/charts/AnalyticsChart";

import {
  FaBoxOpen,
  FaUsers,
  FaShoppingCart,
  FaRupeeSign,
} from "react-icons/fa";

function Dashboard() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCustomers: 0,
    totalOrders: 0,
    totalRevenue: 0,
    lowStock: 0,
    outOfStock: 0,
    recentOrders: [],
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/dashboard"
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
              title="Total Customers"
              value={stats.totalCustomers}
              color="#198754"
              icon={<FaUsers />}
            />

            <DashboardCard
              title="Total Orders"
              value={stats.totalOrders}
              color="#ffc107"
              icon={<FaShoppingCart />}
            />

            <DashboardCard
              title="Revenue"
              value={`₹${stats.totalRevenue}`}
              color="#dc3545"
              icon={<FaRupeeSign />}
            />

          </div>

          <AnalyticsChart stats={stats} />

          <RecentOrders orders={stats.recentOrders} />

        </div>

      </div>

    </div>
  );
}

export default Dashboard;