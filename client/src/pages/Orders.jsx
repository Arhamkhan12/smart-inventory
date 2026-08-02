import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import OrderForm from "../components/forms/OrderForm";
import SearchOrder from "../components/forms/SearchOrder";
import OrderTable from "../components/tables/OrderTable";
import Pagination from "../components/pagination/Pagination";

function Orders() {
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const ordersPerPage = 5;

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

  // Fetch Customers
  const fetchCustomers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/customers"
      );

      setCustomers(res.data);
    } catch (error) {
      toast.error("Failed to load customers");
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
    fetchCustomers();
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
      fetchProducts();

    } catch (error) {
      toast.error("Delete Failed");
    }
  };

  // Search
  const filteredOrders = orders.filter((order) => {
    const customerMatch = order.customerName
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const productMatch = order.product?.name
      ?.toLowerCase()
      .includes(search.toLowerCase());

    return customerMatch || productMatch;
  });

  // Pagination
  const totalPages = Math.ceil(
    filteredOrders.length / ordersPerPage
  );

  const indexOfLastOrder =
    currentPage * ordersPerPage;

  const indexOfFirstOrder =
    indexOfLastOrder - ordersPerPage;

  const currentOrders =
    filteredOrders.slice(
      indexOfFirstOrder,
      indexOfLastOrder
    );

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
            customers={customers}
            createOrder={createOrder}
          />

          <SearchOrder
            search={search}
            setSearch={setSearch}
          />

          <OrderTable
            orders={currentOrders}
            deleteOrder={deleteOrder}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            setCurrentPage={setCurrentPage}
          />

        </div>

      </div>

    </div>
  );
}

export default Orders;