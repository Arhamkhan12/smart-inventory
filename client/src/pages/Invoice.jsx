import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

function Invoice() {
  const { id } = useParams();

  const [order, setOrder] = useState(null);

  useEffect(() => {
    fetchInvoice();
  }, []);

  const fetchInvoice = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/invoice/${id}`
      );

      setOrder(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  // ===============================
  // Download Professional PDF
  // ===============================

  const downloadPDF = () => {

    const doc = new jsPDF();

    // Company

    doc.setFontSize(22);
    doc.setTextColor(33,150,243);
    doc.text("SMART INVENTORY",14,20);

    doc.setFontSize(11);
    doc.setTextColor(100);

    doc.text(
      "Lucknow, Uttar Pradesh",
      14,
      28
    );

    doc.text(
      "Email : support@smartinventory.com",
      14,
      34
    );

    doc.text(
      "Phone : +91 9876543210",
      14,
      40
    );

    // Invoice Box

    doc.setFontSize(18);
    doc.setTextColor(0);

    doc.text(
      "INVOICE",
      155,
      20
    );

    doc.setFontSize(11);

    doc.text(
      `Invoice : #${order._id.slice(-6)}`,
      140,
      30
    );

    doc.text(
      `Date : ${new Date(
        order.createdAt
      ).toLocaleDateString()}`,
      140,
      36
    );

    doc.text(
      "Status : PAID",
      140,
      42
    );

    // Customer

    doc.setFontSize(14);

    doc.text(
      "Bill To",
      14,
      58
    );

    doc.setFontSize(11);

    doc.text(
      order.customerName,
      14,
      66
    );

    autoTable(doc,{

      startY:80,

      head:[[
        "Product",
        "Price",
        "Qty",
        "Total"
      ]],

      body:[[
        order.product?.name,
        `Rs. ${order.product?.price}`,
        order.quantity,
        `Rs. ${order.totalPrice}`
      ]],

      headStyles:{
        fillColor:[33,150,243]
      }

    });

    const y = doc.lastAutoTable.finalY + 15;

    doc.setFontSize(15);

    doc.text(
      `Grand Total : Rs. ${order.totalPrice}`,
      130,
      y
    );

    doc.setDrawColor(200);

    doc.line(
      14,
      y+12,
      195,
      y+12
    );

    doc.setFontSize(11);

    doc.text(
      "Thank you for shopping with Smart Inventory.",
      14,
      y+24
    );

    doc.text(
      "Authorized Signature",
      145,
      y+24
    );

    doc.save(
      `Invoice-${order._id.slice(-6)}.pdf`
    );

  };

  if(!order){
    return(
      <div className="text-center mt-5">
        Loading Invoice...
      </div>
    );
  }
    // ===============================
  // Print Invoice
  // ===============================

  const printInvoice = () => {
    window.print();
  };

  return (
    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1">

        <Navbar />

        <div className="container py-4">

          <div className="d-flex justify-content-end gap-2 mb-3">

            <button
              className="btn btn-success"
              onClick={downloadPDF}
            >
              Download PDF
            </button>

            <button
              className="btn btn-primary"
              onClick={printInvoice}
            >
              Print
            </button>

          </div>

          <div className="card shadow-lg border-0">

            <div className="card-body p-5">

              {/* Header */}

              <div className="row align-items-center">

                <div className="col-md-6">

                  <h1
                    className="fw-bold text-primary"
                  >
                    SMART INVENTORY
                  </h1>

                  <p className="mb-1">
                    Lucknow, Uttar Pradesh
                  </p>

                  <p className="mb-1">
                    support@smartinventory.com
                  </p>

                  <p>
                    +91 9876543210
                  </p>

                </div>

                <div className="col-md-6 text-end">

                  <h2 className="fw-bold">
                    INVOICE
                  </h2>

                  <p className="mb-1">
                    <strong>ID :</strong>
                    {" "}
                    #{order._id.slice(-6)}
                  </p>

                  <p className="mb-1">
                    <strong>Date :</strong>
                    {" "}
                    {new Date(
                      order.createdAt
                    ).toLocaleDateString()}
                  </p>

                  <span className="badge bg-success fs-6">
                    PAID
                  </span>

                </div>

              </div>

              <hr className="my-4" />

              {/* Customer */}

              <div className="card border-primary mb-4">

                <div className="card-header bg-primary text-white">

                  Customer Details

                </div>

                <div className="card-body">

                  <h5 className="mb-0">
                    {order.customerName}
                  </h5>

                </div>

              </div>

              {/* Products */}

              <table className="table table-bordered table-hover">

                <thead className="table-primary">

                  <tr>

                    <th>Product</th>

                    <th>Price</th>

                    <th>Quantity</th>

                    <th>Total</th>

                  </tr>

                </thead>

                <tbody>

                  <tr>

                    <td>
                      {order.product?.name}
                    </td>

                    <td>
                      Rs. {order.product?.price}
                    </td>

                    <td>
                      {order.quantity}
                    </td>

                    <td>
                      Rs. {order.totalPrice}
                    </td>

                  </tr>

                </tbody>

              </table>
                            <div className="row mt-5">

                <div className="col-md-6">

                  <div className="card border-success">

                    <div className="card-header bg-success text-white">
                      Payment Information
                    </div>

                    <div className="card-body">

                      <p className="mb-2">
                        <strong>Status :</strong>{" "}
                        <span className="badge bg-success">
                          PAID
                        </span>
                      </p>

                      <p className="mb-0">
                        Thank you for your purchase.
                      </p>

                    </div>

                  </div>

                </div>

                <div className="col-md-6">

                  <div className="card border-primary">

                    <div className="card-body text-end">

                      <h5>Subtotal</h5>

                      <h4>
                        Rs. {order.totalPrice}
                      </h4>

                      <hr />

                      <h2 className="text-success fw-bold">
                        Grand Total
                      </h2>

                      <h1 className="text-success">
                        Rs. {order.totalPrice}
                      </h1>

                    </div>

                  </div>

                </div>

              </div>

              <div className="row mt-5">

                <div className="col-md-6">

                  <p className="text-muted">
                    Thank you for shopping with Smart Inventory.
                  </p>

                </div>

                <div className="col-md-6 text-end">

                  <br />
                  <br />

                  <hr />

                  <h6>Authorized Signature</h6>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Invoice;