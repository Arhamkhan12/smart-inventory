function CustomerTable({
  customers,
  editCustomer,
  deleteCustomer,
}) {
  return (
    <div className="card shadow mt-4">
      <div className="card-header bg-dark text-white">
        <h4 className="mb-0">Customer List</h4>
      </div>

      <div className="card-body table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>City</th>
              <th>State</th>
              <th>Pincode</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {customers.length === 0 ? (
              <tr>
                <td
                  colSpan="9"
                  className="text-center"
                >
                  No Customers Found
                </td>
              </tr>
            ) : (
              customers.map((customer, index) => (
                <tr key={customer._id}>
                  <td>{index + 1}</td>

                  <td>{customer.name}</td>

                  <td>{customer.email}</td>

                  <td>{customer.phone}</td>

                  <td>{customer.city}</td>

                  <td>{customer.state}</td>

                  <td>{customer.pincode}</td>

                  <td>{customer.address}</td>

                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() =>
                        editCustomer(customer)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        deleteCustomer(customer._id)
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default CustomerTable;