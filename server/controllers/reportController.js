import Order from "../models/Order.js";

export const getReport = async (req, res) => {
  try {
    const revenue = await Order.aggregate([
      {
        $group: {
          _id: null,
          totalRevenue: {
            $sum: "$totalPrice",
          },
          totalOrders: {
            $sum: 1,
          },
          totalProductsSold: {
            $sum: "$quantity",
          },
        },
      },
    ]);

    const summary =
      revenue.length > 0
        ? revenue[0]
        : {
            totalRevenue: 0,
            totalOrders: 0,
            totalProductsSold: 0,
          };

    const recentSales = await Order.find()
      .populate("product", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      summary,
      recentSales,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};