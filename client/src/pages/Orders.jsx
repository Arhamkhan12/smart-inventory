import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import OrderForm from "../components/forms/OrderForm";
import OrderTable from "../components/tables/OrderTable";

function Orders() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  // Fetch Products
  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/products"
      );

      setProducts(res.data);
    } catch (error) {
      toast.error("Failed to load products");
    }
  };

  // Fetch Orders
  const fetchOrders = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/orders"
      );

      setOrders(res.data);
    } catch (error) {
      toast.error("Failed to load orders");
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  // Create Order
  const createOrder = async (order) => {
    try {
      await axios.post(
        "http://localhost:5000/api/orders",
        order
      );

      toast.success("Order Created");

      fetchOrders();
      fetchProducts();

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to create order"
      );
    }
  };

  // Delete Order
  const deleteOrder = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/orders/${id}`
      );

      toast.success("Order Deleted");

      fetchOrders();

    } catch (error) {
      toast.error("Delete Failed");
    }
  };

  return (
    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1">

        <Navbar />

        <div className="container-fluid p-4">

          <h2 className="fw-bold mb-4">
            Order Management
          </h2>

          <OrderForm
            products={products}
            createOrder={createOrder}
          />

          <OrderTable
            orders={orders}
            deleteOrder={deleteOrder}
          />

        </div>

      </div>

    </div>
  );
}

export default Orders;