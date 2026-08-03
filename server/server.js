import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import supplierRoutes from "./routes/supplierRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";
import stockHistoryRoutes from "./routes/stockHistoryRoutes.js";
import invoiceRoutes from "./routes/invoiceRoutes.js";

dotenv.config();

const app = express();

// ======================
// Connect MongoDB
// ======================

connectDB();

// ======================
// Middlewares
// ======================

app.use(cors());
app.use(express.json());

// ======================
// Home Route
// ======================

app.get("/", (req, res) => {
  res.send("Smart Inventory API Running...");
});

// ======================
// API Routes
// ======================

app.use("/api/auth", authRoutes);

app.use("/api/products", productRoutes);

app.use("/api/dashboard", dashboardRoutes);

app.use("/api/categories", categoryRoutes);

app.use("/api/customers", customerRoutes);

app.use("/api/orders", orderRoutes);

app.use("/api/suppliers", supplierRoutes);

app.use("/api/reports", reportRoutes);

app.use("/api/stock-history", stockHistoryRoutes);

app.use("/api/invoice", invoiceRoutes);

// ======================
// Start Server
// ======================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});