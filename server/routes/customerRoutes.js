import express from "express";

import {
  getCustomers,
  addCustomer,
  updateCustomer,
  deleteCustomer,
} from "../controllers/customerController.js";

const router = express.Router();

// Get All Customers
router.get("/", getCustomers);

// Add Customer
router.post("/", addCustomer);

// Update Customer
router.put("/:id", updateCustomer);

// Delete Customer
router.delete("/:id", deleteCustomer);

export default router;