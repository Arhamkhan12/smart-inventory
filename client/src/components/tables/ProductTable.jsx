import Swal from "sweetalert2";

function ProductTable({
  products,
  deleteProduct,
  editProduct,
}) {
  const handleDelete = (id) => {
    Swal.fire({
      title: "Delete Product?",
      text: "You won't be able to recover this product!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, Delete",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteProduct(id);

        Swal.fire({
          icon: "success",
          title: "Deleted!",
          text: "Product deleted successfully.",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  };

  return (
    <div className="card shadow mt-4">
      <div className="card-header bg-dark text-white">
        <h4 className="mb-0">Product List</h4>
      </div>

      <div className="card-body table-responsive">
        <table className="table table-bordered table-hover align-middle">

          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Image</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Description</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {products.length === 0 ? (
              <tr>
                <td colSpan="9" className="text-center">
                  No Products Found
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product._id}>

                  <td>{product._id.slice(-6)}</td>

                  <td>
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        width="70"
                        height="70"
                        style={{
                          objectFit: "cover",
                          borderRadius: "8px",
                        }}
                      />
                    ) : (
                      <span className="text-muted">
                        No Image
                      </span>
                    )}
                  </td>

                  <td>{product.name}</td>

                  <td>{product.category}</td>

                  <td>₹{product.price}</td>

                  <td>{product.stock}</td>

                  <td>{product.description}</td>

                  <td>
                    {product.stock > 0 ? (
                      <span className="badge bg-success">
                        In Stock
                      </span>
                    ) : (
                      <span className="badge bg-danger">
                        Out of Stock
                      </span>
                    )}
                  </td>

                  <td>

                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => editProduct(product)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        handleDelete(product._id)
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

export default ProductTable;