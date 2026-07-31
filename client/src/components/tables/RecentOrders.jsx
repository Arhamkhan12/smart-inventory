import { useEffect, useState } from "react";
import axios from "axios";

function RecentOrders() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchRecentProducts();
  }, []);

  const fetchRecentProducts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/products/recent"
      );

      setProducts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="card shadow mt-4">

      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">Recent Products</h5>
      </div>

      <div className="card-body">

        <table className="table table-hover">

          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {products.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center">
                  No Products Found
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product._id}>

                  <td>{product.name}</td>

                  <td>{product.category}</td>

                  <td>₹{product.price}</td>

                  <td>{product.stock}</td>

                  <td>
                    {product.stock > 0 ? (
                      <span className="badge bg-success">
                        In Stock
                      </span>
                    ) : (
                      <span className="badge bg-danger">
                        Out Of Stock
                      </span>
                    )}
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