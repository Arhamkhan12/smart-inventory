import Order from "../models/Order.js";

export const getInvoice = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("product");

    if (!order) {
      return res.status(404).json({
        message: "Order Not Found",
      });
    }

    res.status(200).json(order);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};