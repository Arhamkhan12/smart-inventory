import { useEffect, useState } from "react";
import axios from "axios";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

function Reports() {
  const [report, setReport] = useState({
    summary: {
      totalRevenue: 0,
      totalOrders: 0,
      totalProductsSold: 0,
    },
    recentSales: [],
  });

  const fetchReport = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/reports"
      );

      setReport(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchReport();
  }, []);

  // =============================
  // Export PDF
  // =============================

  const exportPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("Smart Inventory Report", 14, 18);

    doc.setFontSize(12);

    doc.text(
      `Total Revenue : Rs. ${report.summary.totalRevenue}`,
      14,
      35
    );

    doc.text(
      `Total Orders : ${report.summary.totalOrders}`,
      14,
      43
    );

    doc.text(
      `Products Sold : ${report.summary.totalProductsSold}`,
      14,
      51
    );

    autoTable(doc, {
      startY: 60,

      head: [
        [
          "#",
          "Customer",
          "Product",
          "Quantity",
          "Total",
          "Date",
        ],
      ],

      body: report.recentSales.map((sale, index) => [
        index + 1,
        sale.customerName,
        sale.product?.name,
        sale.quantity,
        `Rs. ${sale.totalPrice}`,
        new Date(sale.createdAt).toLocaleDateString(),
      ]),
    });

    doc.save("SmartInventoryReport.pdf");
  };

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="flex-grow-1">
        <Navbar />

        <div className="container-fluid p-4">

          <div className="d-flex justify-content-between align-items-center mb-4">

            <h2 className="fw-bold">
              Sales Reports
            </h2>

            <button
              className="btn btn-danger"
              onClick={exportPDF}
            >
              Export PDF
            </button>

          </div>

          {/* Summary Cards */}

          <div className="row mb-4">

            <div className="col-md-4">

              <div className="card shadow border-0 bg-success text-white">

                <div className="card-body">

                  <h5>Total Revenue</h5>

                  <h2>
                    Rs. {report.summary.totalRevenue}
                  </h2>

                </div>

              </div>

            </div>

            <div className="col-md-4">

              <div className="card shadow border-0 bg-primary text-white">

                <div className="card-body">

                  <h5>Total Orders</h5>

                  <h2>
                    {report.summary.totalOrders}
                  </h2>

                </div>

              </div>

            </div>

            <div className="col-md-4">

              <div className="card shadow border-0 bg-warning text-dark">

                <div className="card-body">

                  <h5>Products Sold</h5>

                  <h2>
                    {report.summary.totalProductsSold}
                  </h2>

                </div>

              </div>

            </div>

          </div>

          {/* Recent Sales */}

          <div className="card shadow">

            <div className="card-header bg-dark text-white">

              <h4 className="mb-0">
                Recent Sales
              </h4>

            </div>

            <div className="card-body table-responsive">

              <table className="table table-bordered table-hover">

                <thead className="table-light">

                  <tr>
                    <th>#</th>
                    <th>Customer</th>
                    <th>Product</th>
                    <th>Quantity</th>
                    <th>Total</th>
                    <th>Date</th>
                  </tr>

                </thead>

                <tbody>

                  {report.recentSales.length === 0 ? (

                    <tr>

                      <td
                        colSpan="6"
                        className="text-center"
                      >
                        No Sales Found
                      </td>

                    </tr>

                  ) : (

                    report.recentSales.map((sale, index) => (

                      <tr key={sale._id}>

                        <td>{index + 1}</td>

                        <td>{sale.customerName}</td>

                        <td>{sale.product?.name}</td>

                        <td>{sale.quantity}</td>

                        <td>
                          Rs. {sale.totalPrice}
                        </td>

                        <td>
                          {new Date(
                            sale.createdAt
                          ).toLocaleDateString()}
                        </td>

                      </tr>

                    ))

                  )}

                </tbody>

              </table>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Reports;