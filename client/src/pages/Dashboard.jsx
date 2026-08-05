import { useEffect, useState } from "react";
import axios from "axios";

import DashboardLayout from "../components/layout/DashboardLayout";
import LoadingSpinner from "../components/common/LoadingSpinner";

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

  const [loading, setLoading] = useState(true);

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
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <DashboardLayout>

      <h2 className="fw-bold mb-4">
        Dashboard
      </h2>

      <div className="row">

        <DashboardCard
          title="Total Products"
          value={stats.totalProducts}
          color="#0d6efd"
          icon={<FaBoxOpen />}
          link="/products"
        />

        <DashboardCard
          title="Total Customers"
          value={stats.totalCustomers}
          color="#198754"
          icon={<FaUsers />}
          link="/customers"
        />

        <DashboardCard
          title="Total Orders"
          value={stats.totalOrders}
          color="#ffc107"
          icon={<FaShoppingCart />}
          link="/orders"
        />

        <DashboardCard
          title="Revenue"
          value={`₹${stats.totalRevenue}`}
          color="#dc3545"
          icon={<FaRupeeSign />}
          link="/reports"
        />

      </div>

      <AnalyticsChart stats={stats} />

      <RecentOrders orders={stats.recentOrders} />

    </DashboardLayout>
  );
}

export default Dashboard;