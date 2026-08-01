import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

import AddCategoryForm from "../components/forms/AddCategoryForm";
import SearchCategory from "../components/forms/SearchCategory";
import CategoryTable from "../components/tables/CategoryTable";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [editingCategory, setEditingCategory] = useState(null);
  const [search, setSearch] = useState("");

  const fetchCategories = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/categories"
      );

      setCategories(res.data);
    } catch (error) {
      toast.error("Failed to load categories");
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const addCategory = async (category) => {
    try {
      if (editingCategory) {
        await axios.put(
          `http://localhost:5000/api/categories/${editingCategory._id}`,
          category
        );

        toast.success("Category Updated");
        setEditingCategory(null);
      } else {
        await axios.post(
          "http://localhost:5000/api/categories",
          category
        );

        toast.success("Category Added");
      }

      fetchCategories();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  const deleteCategory = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/categories/${id}`
      );

      toast.success("Category Deleted");

      fetchCategories();
    } catch (error) {
      toast.error("Delete Failed");
    }
  };

  const filteredCategories = categories.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1">

        <Navbar />

        <div className="container-fluid mt-4">

          <h2 className="fw-bold mb-4">
            Categories Management
          </h2>

          <AddCategoryForm
            addCategory={addCategory}
            editingCategory={editingCategory}
          />

          <SearchCategory
            search={search}
            setSearch={setSearch}
          />

          <CategoryTable
            categories={filteredCategories}
            deleteCategory={deleteCategory}
            editCategory={setEditingCategory}
          />

        </div>

      </div>

    </div>
  );
}

export default Categories;