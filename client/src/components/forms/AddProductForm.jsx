import { useState, useEffect } from "react";

function AddProductForm({
  addProduct,
  editingProduct,
  categories,
}) {
  const [product, setProduct] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    description: "",
    image: null,
  });

  useEffect(() => {
    if (editingProduct) {
      setProduct({
        ...editingProduct,
        image: null,
      });
    }
  }, [editingProduct]);

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setProduct({
        ...product,
        image: e.target.files[0],
      });
      return;
    }

    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !product.name ||
      !product.category ||
      !product.price ||
      !product.stock
    ) {
      alert("Please fill all fields");
      return;
    }

    addProduct(product);

    setProduct({
      name: "",
      category: "",
      price: "",
      stock: "",
      description: "",
      image: null,
    });

    e.target.reset();
  };

  return (
    <div className="card shadow mt-4">
      <div className="card-header bg-primary text-white">
        <h4>
          {editingProduct
            ? "Update Product"
            : "Add New Product"}
        </h4>
      </div>

      <div className="card-body">
        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label>Product Name</label>

            <input
              type="text"
              name="name"
              className="form-control"
              value={product.name}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label>Category</label>

            <select
              name="category"
              className="form-select"
              value={product.category}
              onChange={handleChange}
            >
              <option value="">
                Select Category
              </option>

              {categories.map((cat) => (
                <option
                  key={cat._id}
                  value={cat.name}
                >
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label>Price</label>

            <input
              type="number"
              name="price"
              className="form-control"
              value={product.price}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label>Stock</label>

            <input
              type="number"
              name="stock"
              className="form-control"
              value={product.stock}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label>Description</label>

            <textarea
              name="description"
              className="form-control"
              rows="3"
              value={product.description}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label>Product Image</label>

            <input
              type="file"
              name="image"
              className="form-control"
              accept="image/*"
              onChange={handleChange}
            />
          </div>

          <button
            className="btn btn-success w-100"
            type="submit"
          >
            {editingProduct
              ? "Update Product"
              : "Save Product"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default AddProductForm;