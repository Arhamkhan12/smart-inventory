function StockHistoryTable({
  history,
}) {
  return (
    <div className="card shadow">

      <div className="card-header bg-dark text-white">

        <h4 className="mb-0">
          Stock History
        </h4>

      </div>

      <div className="card-body table-responsive">

        <table className="table table-bordered table-hover align-middle">

          <thead className="table-light">

            <tr>

              <th>#</th>
              <th>Product</th>
              <th>Action</th>
              <th>Quantity</th>
              <th>Stock After</th>
              <th>Date</th>

            </tr>

          </thead>

          <tbody>

            {history.length === 0 ? (

              <tr>

                <td
                  colSpan="6"
                  className="text-center"
                >
                  No Stock History Found
                </td>

              </tr>

            ) : (

              history.map((item, index) => (

                <tr key={item._id}>

                  <td>{index + 1}</td>

                  <td>{item.productName}</td>

                  <td>

                    <span
                      className={
                        item.action === "Added"
                          ? "badge bg-success"
                          : item.action === "Deleted"
                          ? "badge bg-danger"
                          : item.action === "Stock Added"
                          ? "badge bg-primary"
                          : "badge bg-warning text-dark"
                      }
                    >
                      {item.action}
                    </span>

                  </td>

                  <td>{item.quantity}</td>

                  <td>{item.stockAfter}</td>

                  <td>
                    {new Date(
                      item.createdAt
                    ).toLocaleString()}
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

export default StockHistoryTable;