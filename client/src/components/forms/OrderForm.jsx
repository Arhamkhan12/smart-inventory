import { useEffect, useState } from "react";

function OrderForm({
  products,
  customers,
  createOrder,
}) {
  const [customerName, setCustomerName] = useState("");
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [total, setTotal] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    if (!productId) {
      setSelectedProduct(null);
      setTotal(0);
      return;
    }

    const product = products.find(
      (p) => p._id === productId
    );

    setSelectedProduct(product);

    if (product) {
      setTotal(product.price * quantity);
    }

  }, [productId, quantity, products]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !customerName ||
      !productId ||
      quantity <= 0
    ) {
      alert("Please fill all fields");
      return;
    }

    if (
      selectedProduct &&
      quantity > selectedProduct.stock
    ) {
      alert("Not enough stock available");
      return;
    }

    createOrder({
      customerName,
      product: productId,
      quantity,
    });

    setCustomerName("");
    setProductId("");
    setQuantity(1);
    setTotal(0);
    setSelectedProduct(null);
  };

  return (
    <div className="card shadow mb-4">

      <div className="card-header bg-primary text-white">
        <h4>Create New Order</h4>
      </div>

      <div className="card-body">

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-6 mb-3">
              <label>Customer</label>

              <select
                className="form-select"
                value={customerName}
                onChange={(e) =>
                  setCustomerName(e.target.value)
                }
              >
                <option value="">
                  Select Customer
                </option>

                {customers.map((customer) => (
                  <option
                    key={customer._id}
                    value={customer.name}
                  >
                    {customer.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-6 mb-3">
              <label>Product</label>

              <select
                className="form-select"
                value={productId}
                onChange={(e) =>
                  setProductId(e.target.value)
                }
              >
                <option value="">
                  Select Product
                </option>

                {products.map((product) => (
                  <option
                    key={product._id}
                    value={product._id}
                  >
                    {product.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-6 mb-3">
              <label>Quantity</label>

              <input
                type="number"
                min="1"
                className="form-control"
                value={quantity}
                onChange={(e) =>
                  setQuantity(Number(e.target.value))
                }
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Price</label>

              <input
                type="text"
                className="form-control"
                value={
                  selectedProduct
                    ? `₹${selectedProduct.price}`
                    : ""
                }
                readOnly
              />
            </div>

          </div>

          {selectedProduct && (
            <div className="alert alert-info">
              <strong>Available Stock:</strong>{" "}
              {selectedProduct.stock}
            </div>
          )}

          <div className="alert alert-success">
            <strong>Total:</strong> ₹{total}
          </div>

          <button
            className="btn btn-success w-100"
            type="submit"
          >
            Create Order
          </button>

        </form>

      </div>

    </div>
  );
}

export default OrderForm;