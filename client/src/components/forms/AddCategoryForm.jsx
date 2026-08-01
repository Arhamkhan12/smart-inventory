import { useState, useEffect } from "react";

function AddCategoryForm({ addCategory, editingCategory }) {
  const [category, setCategory] = useState({
    name: "",
    description: "",
  });

  useEffect(() => {
    if (editingCategory) {
      setCategory({
        name: editingCategory.name,
        description: editingCategory.description,
      });
    }
  }, [editingCategory]);

  const handleChange = (e) => {
    setCategory({
      ...category,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!category.name) {
      alert("Category Name is required");
      return;
    }

    addCategory(category);

    setCategory({
      name: "",
      description: "",
    });
  };

  return (
    <div className="card shadow mb-4">

      <div className="card-header bg-primary text-white">
        <h4>
          {editingCategory ? "Update Category" : "Add Category"}
        </h4>
      </div>

      <div className="card-body">

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">
              Category Name
            </label>

            <input
              type="text"
              className="form-control"
              name="name"
              value={category.name}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">

            <label className="form-label">
              Description
            </label>

            <textarea
              className="form-control"
              rows="3"
              name="description"
              value={category.description}
              onChange={handleChange}
            />

          </div>

          <button
            className="btn btn-success w-100"
            type="submit"
          >
            {editingCategory ? "Update Category" : "Save Category"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddCategoryForm;