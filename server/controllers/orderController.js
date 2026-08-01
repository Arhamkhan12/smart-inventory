import Order from "../models/Order.js";
import Product from "../models/Product.js";

// Get Orders
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("product");

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Create Order
export const createOrder = async (req, res) => {
  try {
    const {
      customerName,
      product,
      quantity,
    } = req.body;

    const selectedProduct =
      await Product.findById(product);

    if (!selectedProduct) {
      return res.status(404).json({
        message: "Product Not Found",
      });
    }

    if (selectedProduct.stock < quantity) {
      return res.status(400).json({
        message: "Not Enough Stock",
      });
    }

    selectedProduct.stock -= quantity;

    await selectedProduct.save();

    const order = await Order.create({
      customerName,
      product,
      quantity,
      totalPrice:
        quantity * selectedProduct.price,
    });

    res.status(201).json(order);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Order
export const deleteOrder = async (
  req,
  res
) => {
  try {
    await Order.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Order Deleted",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};