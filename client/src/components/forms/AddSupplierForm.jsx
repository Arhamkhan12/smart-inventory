import { useState, useEffect } from "react";

function AddSupplierForm({
  addSupplier,
  editingSupplier,
}) {
  const [supplier, setSupplier] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    if (editingSupplier) {
      setSupplier(editingSupplier);
    }
  }, [editingSupplier]);

  const handleChange = (e) => {
    setSupplier({
      ...supplier,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !supplier.name ||
      !supplier.phone
    ) {
      alert("Please fill required fields");
      return;
    }

    addSupplier(supplier);

    setSupplier({
      name: "",
      email: "",
      phone: "",
      address: "",
    });
  };

  return (
    <div className="card shadow mb-4">

      <div className="card-header bg-primary text-white">
        <h4>
          {editingSupplier
            ? "Update Supplier"
            : "Add Supplier"}
        </h4>
      </div>

      <div className="card-body">

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label>Name</label>

            <input
              type="text"
              name="name"
              className="form-control"
              value={supplier.name}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label>Email</label>

            <input
              type="email"
              name="email"
              className="form-control"
              value={supplier.email}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label>Phone</label>

            <input
              type="text"
              name="phone"
              className="form-control"
              value={supplier.phone}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label>Address</label>

            <textarea
              name="address"
              rows="3"
              className="form-control"
              value={supplier.address}
              onChange={handleChange}
            />
          </div>

          <button
            className="btn btn-success w-100"
            type="submit"
          >
            {editingSupplier
              ? "Update Supplier"
              : "Save Supplier"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddSupplierForm;