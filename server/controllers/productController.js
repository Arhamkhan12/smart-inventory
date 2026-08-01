import Product from "../models/Product.js";
import cloudinary from "../config/cloudinary.js";

// =======================
// Get All Products
// =======================
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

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
    const { name, category, price, stock, description } = req.body;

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

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      data,
      {
        new: true,
      }
    );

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
      .sort({ createdAt: -1 })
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
    const totalProducts = await Product.countDocuments();

    const lowStockProducts = await Product.countDocuments({
      stock: {
        $gt: 0,
        $lte: 5,
      },
    });

    const outOfStockProducts = await Product.countDocuments({
      stock: 0,
    });

    const recentProducts = await Product.find()
      .sort({ createdAt: -1 })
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