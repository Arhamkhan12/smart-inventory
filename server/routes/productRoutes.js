import express from "express";

import upload from "../middleware/upload.js";

import {
  getProducts,
  getRecentProducts,
  getDashboardStats,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

const router = express.Router();

router.get("/dashboard", getDashboardStats);

router.get("/recent", getRecentProducts);

router.get("/", getProducts);

router.post("/", upload.single("image"), addProduct);

router.put("/:id", upload.single("image"), updateProduct);

router.delete("/:id", deleteProduct);

export default router;