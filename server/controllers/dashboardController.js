import Product from "../models/Product.js";

export const getDashboardStats = async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();

    const lowStock = await Product.countDocuments({
      stock: { $lt: 10 },
    });

    const outOfStock = await Product.countDocuments({
      stock: 0,
    });

    res.status(200).json({
      totalProducts,
      lowStock,
      outOfStock,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
