import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

import AddSupplierForm from "../components/forms/AddSupplierForm";
import SearchSupplier from "../components/forms/SearchSupplier";
import SupplierTable from "../components/tables/SupplierTable";

function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [search, setSearch] = useState("");

  const fetchSuppliers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/suppliers"
      );

      setSuppliers(res.data);
    } catch (error) {
      toast.error("Failed to load suppliers");
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const addSupplier = async (supplier) => {
    try {
      if (editingSupplier) {
        await axios.put(
          `http://localhost:5000/api/suppliers/${editingSupplier._id}`,
          supplier
        );

        toast.success("Supplier Updated");
        setEditingSupplier(null);
      } else {
        await axios.post(
          "http://localhost:5000/api/suppliers",
          supplier
        );

        toast.success("Supplier Added");
      }

      fetchSuppliers();

    } catch (error) {
      toast.error("Operation Failed");
    }
  };

  const deleteSupplier = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/suppliers/${id}`
      );

      toast.success("Supplier Deleted");

      fetchSuppliers();

    } catch (error) {
      toast.error("Delete Failed");
    }
  };

  const editSupplier = (supplier) => {
    setEditingSupplier(supplier);
  };

  const filteredSuppliers = suppliers.filter((supplier) =>
    supplier.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="container-fluid p-4">

      <h2 className="fw-bold mb-4">
        Suppliers Management
      </h2>

      <AddSupplierForm
        addSupplier={addSupplier}
        editingSupplier={editingSupplier}
      />

      <SearchSupplier
        search={search}
        setSearch={setSearch}
      />

      <SupplierTable
        suppliers={filteredSuppliers}
        deleteSupplier={deleteSupplier}
        editSupplier={editSupplier}
      />

    </div>
  );
}

export default Suppliers;