import { useState, useEffect } from "react";

function CustomerForm({
  addCustomer,
  editingCustomer,
}) {
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  useEffect(() => {
    if (editingCustomer) {
      setCustomer(editingCustomer);
    }
  }, [editingCustomer]);

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !customer.name ||
      !customer.email ||
      !customer.phone
    ) {
      alert("Please fill required fields");
      return;
    }

    addCustomer(customer);

    setCustomer({
      name: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
    });
  };

  return (
    <div className="card shadow mb-4">
      <div className="card-header bg-primary text-white">
        <h4>
          {editingCustomer
            ? "Update Customer"
            : "Add Customer"}
        </h4>
      </div>

      <div className="card-body">

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-6 mb-3">
              <label>Name</label>

              <input
                type="text"
                name="name"
                className="form-control"
                value={customer.name}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Email</label>

              <input
                type="email"
                name="email"
                className="form-control"
                value={customer.email}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Phone</label>

              <input
                type="text"
                name="phone"
                className="form-control"
                value={customer.phone}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>City</label>

              <input
                type="text"
                name="city"
                className="form-control"
                value={customer.city}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>State</label>

              <input
                type="text"
                name="state"
                className="form-control"
                value={customer.state}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Pincode</label>

              <input
                type="text"
                name="pincode"
                className="form-control"
                value={customer.pincode}
                onChange={handleChange}
              />
            </div>

            <div className="col-12 mb-3">
              <label>Address</label>

              <textarea
                rows="3"
                name="address"
                className="form-control"
                value={customer.address}
                onChange={handleChange}
              />
            </div>

          </div>

          <button
            className="btn btn-success w-100"
            type="submit"
          >
            {editingCustomer
              ? "Update Customer"
              : "Save Customer"}
          </button>

        </form>

      </div>
    </div>
  );
}

export default CustomerForm;