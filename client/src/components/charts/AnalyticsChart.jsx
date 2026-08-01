import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

function AnalyticsChart({ stats }) {
  const barData = {
    labels: ["Products", "Customers", "Orders"],
    datasets: [
      {
        label: "Inventory Overview",
        data: [
          stats.totalProducts,
          stats.totalCustomers,
          stats.totalOrders,
        ],
        backgroundColor: [
          "#0d6efd",
          "#198754",
          "#ffc107",
        ],
      },
    ],
  };

  const pieData = {
    labels: ["In Stock", "Low Stock", "Out Of Stock"],
    datasets: [
      {
        data: [
          stats.totalProducts -
            stats.lowStock -
            stats.outOfStock,
          stats.lowStock,
          stats.outOfStock,
        ],
        backgroundColor: [
          "#198754",
          "#ffc107",
          "#dc3545",
        ],
      },
    ],
  };

  return (
    <div className="row mt-4">

      <div className="col-md-7">
        <div className="card shadow">
          <div className="card-header bg-primary text-white">
            Inventory Analytics
          </div>

          <div className="card-body">
            <Bar data={barData} />
          </div>
        </div>
      </div>

      <div className="col-md-5">
        <div className="card shadow">
          <div className="card-header bg-success text-white">
            Stock Distribution
          </div>

          <div className="card-body">
            <Pie data={pieData} />
          </div>
        </div>
      </div>

    </div>
  );
}

export default AnalyticsChart;