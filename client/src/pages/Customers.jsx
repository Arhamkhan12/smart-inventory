import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import CustomerForm from "../components/forms/CustomerForm";
import CustomerTable from "../components/tables/CustomerTable";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [editingCustomer, setEditingCustomer] = useState(null);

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

  useEffect(() => {
    fetchCustomers();
  }, []);

  // Add / Update Customer
  const addCustomer = async (customer) => {
    try {
      if (editingCustomer) {
        await axios.put(
          `http://localhost:5000/api/customers/${editingCustomer._id}`,
          customer
        );

        toast.success("Customer Updated");

        setEditingCustomer(null);
      } else {
        await axios.post(
          "http://localhost:5000/api/customers",
          customer
        );

        toast.success("Customer Added");
      }

      fetchCustomers();

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Something went wrong"
      );
    }
  };

  // Delete Customer
  const deleteCustomer = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/customers/${id}`
      );

      toast.success("Customer Deleted");

      fetchCustomers();

    } catch (error) {
      toast.error("Delete Failed");
    }
  };

  // Edit Customer
  const editCustomer = (customer) => {
    setEditingCustomer(customer);
  };

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="flex-grow-1">
        <Navbar />

        <div className="container-fluid p-4">

          <h2 className="fw-bold mb-4">
            Customer Management
          </h2>

          <CustomerForm
            addCustomer={addCustomer}
            editingCustomer={editingCustomer}
          />

          <CustomerTable
            customers={customers}
            editCustomer={editCustomer}
            deleteCustomer={deleteCustomer}
          />

        </div>
      </div>
    </div>
  );
}

export default Customers;