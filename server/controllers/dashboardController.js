import Product from "../models/Product.js";
import Customer from "../models/Customer.js";
import Order from "../models/Order.js";

export const getDashboardStats = async (req, res) => {
  try {
    // Counts
    const totalProducts = await Product.countDocuments();
    const totalCustomers = await Customer.countDocuments();
    const totalOrders = await Order.countDocuments();

    // Stock
    const lowStock = await Product.countDocuments({
      stock: { $lt: 10, $gt: 0 },
    });

    const outOfStock = await Product.countDocuments({
      stock: 0,
    });

    // Revenue
   const revenueData = await Order.aggregate([
  {
    $group: {
      _id: null,
      totalRevenue: {
        $sum: "$totalPrice",
      },
    },
  },
]);

console.log("Revenue Data:", revenueData);

    const totalRevenue =
      revenueData.length > 0
        ? revenueData[0].totalRevenue
        : 0;

    // Recent Orders
    const recentOrders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("product", "name");

    res.status(200).json({
      totalProducts,
      totalCustomers,
      totalOrders,
      totalRevenue,
      lowStock,
      outOfStock,
      recentOrders,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};