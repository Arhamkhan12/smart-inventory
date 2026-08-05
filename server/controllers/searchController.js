import Product from "../models/Product.js";
import Customer from "../models/Customer.js";
import Supplier from "../models/Supplier.js";
import Order from "../models/Order.js";

// =======================================
// Global Search
// =======================================

export const globalSearch = async (req, res) => {
  try {
    const keyword = req.query.q;

    if (!keyword) {
      return res.status(200).json([]);
    }

    // ================= Products =================

    const products = await Product.find({
      $or: [
        {
          name: {
            $regex: keyword,
            $options: "i",
          },
        },
        {
          category: {
            $regex: keyword,
            $options: "i",
          },
        },
      ],
    }).limit(5);

    // ================= Customers =================

    const customers = await Customer.find({
      $or: [
        {
          name: {
            $regex: keyword,
            $options: "i",
          },
        },
        {
          email: {
            $regex: keyword,
            $options: "i",
          },
        },
        {
          phone: {
            $regex: keyword,
            $options: "i",
          },
        },
      ],
    }).limit(5);

    // ================= Suppliers =================

    const suppliers = await Supplier.find({
      $or: [
        {
          name: {
            $regex: keyword,
            $options: "i",
          },
        },
        {
          email: {
            $regex: keyword,
            $options: "i",
          },
        },
        {
          phone: {
            $regex: keyword,
            $options: "i",
          },
        },
      ],
    }).limit(5);

    // ================= Orders =================

    const orders = await Order.find({
      customerName: {
        $regex: keyword,
        $options: "i",
      },
    })
      .populate("product", "name")
      .limit(5);

          // ================= Response =================

    const results = [
      ...products.map((item) => ({
        _id: item._id,
        title: item.name,
        subtitle: item.category,
        type: "product",
      })),

      ...customers.map((item) => ({
        _id: item._id,
        title: item.name,
        subtitle: item.email,
        type: "customer",
      })),

      ...suppliers.map((item) => ({
        _id: item._id,
        title: item.name,
        subtitle: item.phone,
        type: "supplier",
      })),

      ...orders.map((item) => ({
        _id: item._id,
        title: item.customerName,
        subtitle: item.product?.name || "No Product",
        type: "order",
      })),
    ];

    res.status(200).json(results);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};