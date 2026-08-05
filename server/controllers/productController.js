import Product from "../models/Product.js";
import cloudinary from "../config/cloudinary.js";
import StockHistory from "../models/StockHistory.js";
import Notification from "../models/Notification.js";

// =======================
// Get All Products
// =======================

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({
      createdAt: -1,
    });

    res.status(200).json(products);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Add Product
// =======================

export const addProduct = async (req, res) => {
  try {
    const {
      name,
      category,
      price,
      stock,
      description,
    } = req.body;

    let image = "";

    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        cloudinary.uploader
          .upload_stream(
            {
              folder: "smart_inventory",
            },
            (error, result) => {
              if (error) reject(error);
              else resolve(result);
            }
          )
          .end(req.file.buffer);
      });

      image = result.secure_url;
    }

    const product = await Product.create({
      name,
      category,
      price,
      stock,
      description,
      image,
    });

    // ==========================
    // Stock History
    // ==========================

    await StockHistory.create({
      product: product._id,
      productName: product.name,
      action: "Added",
      quantity: Number(stock),
      stockAfter: Number(stock),
    });

    // ==========================
    // Notification
    // ==========================

    await Notification.create({
      title: "New Product Added",
      message: `${product.name} has been added successfully.`,
      type: "product",
      isRead: false,
    });

    if (Number(stock) <= 5) {
      await Notification.create({
        title: "Low Stock Alert",
        message: `${product.name} has only ${stock} items in stock.`,
        type: "stock",
        isRead: false,
      });
    }

    res.status(201).json(product);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Update Product
// =======================

export const updateProduct = async (req, res) => {
  try {
    const oldProduct = await Product.findById(req.params.id);

    if (!oldProduct) {
      return res.status(404).json({
        message: "Product Not Found",
      });
    }

    let data = req.body;

    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        cloudinary.uploader
          .upload_stream(
            {
              folder: "smart_inventory",
            },
            (error, result) => {
              if (error) reject(error);
              else resolve(result);
            }
          )
          .end(req.file.buffer);
      });

      data.image = result.secure_url;
    }

    const newStock =
      data.stock !== undefined
        ? Number(data.stock)
        : oldProduct.stock;

    if (newStock !== oldProduct.stock) {
      const difference = newStock - oldProduct.stock;

      await StockHistory.create({
        product: oldProduct._id,
        productName: oldProduct.name,
        action:
          difference > 0
            ? "Stock Added"
            : "Stock Removed",
        quantity: Math.abs(difference),
        stockAfter: newStock,
      });
    }

    const product =
      await Product.findByIdAndUpdate(
        req.params.id,
        data,
        {
          new: true,
        }
      );

          // ==========================
    // Notification
    // ==========================

    await Notification.create({
      title: "Product Updated",
      message: `${product.name} has been updated.`,
      type: "product",
      isRead: false,
    });

    if (product.stock <= 5 && product.stock > 0) {
      await Notification.create({
        title: "Low Stock Alert",
        message: `${product.name} has only ${product.stock} items left.`,
        type: "stock",
        isRead: false,
      });
    }

    if (product.stock === 0) {
      await Notification.create({
        title: "Out Of Stock",
        message: `${product.name} is now out of stock.`,
        type: "stock",
        isRead: false,
      });
    }

    res.status(200).json(product);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Delete Product
// =======================

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product Not Found",
      });
    }

    await StockHistory.create({
      product: product._id,
      productName: product.name,
      action: "Deleted",
      quantity: product.stock,
      stockAfter: 0,
    });

    await Notification.create({
      title: "Product Deleted",
      message: `${product.name} has been deleted.`,
      type: "product",
      isRead: false,
    });

    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Product Deleted Successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Get Recent Products
// =======================

export const getRecentProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .sort({
        createdAt: -1,
      })
      .limit(5);

    res.status(200).json(products);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Dashboard Stats
// =======================

export const getDashboardStats = async (req, res) => {
  try {

    const totalProducts =
      await Product.countDocuments();

    const lowStockProducts =
      await Product.countDocuments({
        stock: {
          $gt: 0,
          $lte: 5,
        },
      });

    const outOfStockProducts =
      await Product.countDocuments({
        stock: 0,
      });

    const recentProducts =
      await Product.find()
        .sort({
          createdAt: -1,
        })
        .limit(5);

    res.status(200).json({
      totalProducts,
      lowStockProducts,
      outOfStockProducts,
      recentProducts,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};