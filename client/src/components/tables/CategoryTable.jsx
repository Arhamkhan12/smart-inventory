import Swal from "sweetalert2";
function CategoryTable({
  categories,
  deleteCategory,
  editCategory,
}) {
   
    const handleDelete = (id) => {
      Swal.fire({
        title: "Delete Category?",
        text: "You won't be able to recover this Category!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#dc3545",
        cancelButtonColor: "#6c757d",
        confirmButtonText: "Yes, Delete",
        cancelButtonText: "Cancel",
      }).then((result) => {
        if (result.isConfirmed) {
          deleteCategory(id);
  
          Swal.fire({
            icon: "success",
            title: "Deleted!",
            text: "Category deleted successfully.",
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
          Category List
        </h4>
      </div>

      <div className="card-body table-responsive">

        <table className="table table-bordered table-hover align-middle">

          <thead className="table-light">

            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Description</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {categories.length === 0 ? (

              <tr>

                <td
                  colSpan="4"
                  className="text-center"
                >
                  No Categories Found
                </td>

              </tr>

            ) : (

              categories.map((category) => (

                <tr key={category._id}>

                  <td>
                    {category._id.slice(-6)}
                  </td>

                  <td>{category.name}</td>

                  <td>{category.description}</td>

                  <td>

                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() =>
                        editCategory(category)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        handleDelete(category._id)
                      }
                    >
                      Delete
                    </button>

                    {/* <button
                      className="btn btn-danger btn-sm"
                      onClick={() => {
                        // // if (
                        // //   window.confirm(
                        // //     "Are you sure you want to delete this category?"
                        // //   )
                        // )
                         {
                          deleteCategory(category._id);
                        }
                      }}
                    >
                      Delete
                    </button> */}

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

export default CategoryTable;