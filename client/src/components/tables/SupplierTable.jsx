import Swal from "sweetalert2";
function SupplierTable({
  suppliers,
  deleteSupplier,
  editSupplier,
}) {
  const handleDelete = (id) => {
        Swal.fire({
          title: "Delete Supplier?",
          text: "You won't be able to recover this Supplier!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#dc3545",
          cancelButtonColor: "#6c757d",
          confirmButtonText: "Yes, Delete",
          cancelButtonText: "Cancel",
        }).then((result) => {
          if (result.isConfirmed) {
            deleteSupplier(id);
    
            Swal.fire({
              icon: "success",
              title: "Deleted!",
              text: "Supplier deleted successfully.",
              timer: 1500,
              showConfirmButton: false,
            });
          };
        });
      };
  return (
    <div className="card shadow">

      <div className="card-header bg-dark text-white">
        <h4 className="mb-0">
          Supplier List
        </h4>
      </div>

      <div className="card-body table-responsive">

        <table className="table table-bordered table-hover align-middle">

          <thead className="table-light">

            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {suppliers.length === 0 ? (

              <tr>

                <td
                  colSpan="6"
                  className="text-center"
                >
                  No Suppliers Found
                </td>

              </tr>

            ) : (

              suppliers.map((supplier) => (

                <tr key={supplier._id}>

                  <td>
                    {supplier._id.slice(-6)}
                  </td>

                  <td>{supplier.name}</td>

                  <td>{supplier.email}</td>

                  <td>{supplier.phone}</td>

                  <td>{supplier.address}</td>

                  <td>

                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() =>
                        editSupplier(supplier)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        handleDelete(supplier._id)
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

export default SupplierTable;