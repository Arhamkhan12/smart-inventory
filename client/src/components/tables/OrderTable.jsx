function OrderTable({ orders, deleteOrder }) {
  return (
    <div className="card shadow mt-4">
      <div className="card-header bg-dark text-white">
        <h4 className="mb-0">Orders List</h4>
      </div>

      <div className="card-body table-responsive">
        <table className="table table-bordered table-hover align-middle">

          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Quantity</th>
              <th>Total</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {orders.length === 0 ? (
              <tr>
                <td
                  colSpan="7"
                  className="text-center"
                >
                  No Orders Found
                </td>
              </tr>
            ) : (
              orders.map((order, index) => (
                <tr key={order._id}>

                  <td>{index + 1}</td>

                  <td>{order.customerName}</td>

                  <td>
                    {order.product?.name}
                  </td>

                  <td>{order.quantity}</td>

                  <td>
                    ₹{order.totalPrice}
                  </td>

                  <td>
                    {new Date(
                      order.createdAt
                    ).toLocaleDateString()}
                  </td>

                  <td>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        deleteOrder(order._id)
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

export default OrderTable;