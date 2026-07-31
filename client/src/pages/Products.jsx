import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

import AddProductForm from "../components/forms/AddProductForm";
import SearchProduct from "../components/forms/SearchProduct";
import CategoryFilter from "../components/forms/CategoryFilter";
import ProductTable from "../components/tables/ProductTable";
import Pagination from "../components/pagination/Pagination";

function Products() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 5;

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

  useEffect(() => {
    fetchProducts();
  }, []);

  // Add / Update Product
  const addProduct = async (newProduct) => {
    try {
      if (editingProduct) {
        await axios.put(
          `http://localhost:5000/api/products/${editingProduct._id}`,
          newProduct
        );

        toast.success("Product Updated");
        setEditingProduct(null);
      } else {
        await axios.post(
          "http://localhost:5000/api/products",
          newProduct
        );

        toast.success("Product Added");
      }

      fetchProducts();
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  // Delete Product
  const deleteProduct = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/products/${id}`
      );

      toast.success("Product Deleted");

      fetchProducts();
    } catch (error) {
      toast.error("Delete Failed");
    }
  };

  // Edit Product
  const editProduct = (product) => {
    setEditingProduct(product);
  };

  // Search + Filter
  const filteredProducts = products.filter((product) => {
    const matchSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" ||
      product.category === category;

    return matchSearch && matchCategory;
  });

  // Pagination
  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const indexOfLastProduct =
    currentPage * productsPerPage;

  const indexOfFirstProduct =
    indexOfLastProduct - productsPerPage;

  const currentProducts =
    filteredProducts.slice(
      indexOfFirstProduct,
      indexOfLastProduct
    );

  return (
    <div className="container-fluid p-4">

      <h2 className="mb-4 fw-bold">
        Products Management
      </h2>

      <AddProductForm
        addProduct={addProduct}
        editingProduct={editingProduct}
      />

      <SearchProduct
        search={search}
        setSearch={setSearch}
      />

      <CategoryFilter
        category={category}
        setCategory={setCategory}
      />

      <ProductTable
        products={currentProducts}
        deleteProduct={deleteProduct}
        editProduct={editProduct}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
      />

    </div>
  );
}

export default Products;