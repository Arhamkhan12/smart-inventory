function RecentOrders({ orders = [] }) {
  return (
    <div className="card shadow mt-4">

      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">Recent Orders</h5>
      </div>

      <div className="card-body">

        <table className="table table-hover">

          <thead>
            <tr>
              <th>Customer</th>
              <th>Product</th>
              <th>Quantity</th>
              <th>Total</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>

            {orders.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center">
                  No Orders Found
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order._id}>

                  <td>{order.customerName}</td>

                  <td>{order.product?.name}</td>

                  <td>{order.quantity}</td>

                  <td>₹{order.totalPrice}</td>

                  <td>
                    {new Date(
                      order.createdAt
                    ).toLocaleDateString()}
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

export default RecentOrders;