import express from "express";

import {
  getSuppliers,
  addSupplier,
  updateSupplier,
  deleteSupplier,
} from "../controllers/supplierController.js";

const router = express.Router();

// Get All Suppliers
router.get("/", getSuppliers);

// Add Supplier
router.post("/", addSupplier);

// Update Supplier
router.put("/:id", updateSupplier);

// Delete Supplier
router.delete("/:id", deleteSupplier);

export default router;