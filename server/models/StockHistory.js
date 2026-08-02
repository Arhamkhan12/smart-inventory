import mongoose from "mongoose";

const stockHistorySchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    productName: {
      type: String,
      required: true,
    },

    action: {
      type: String,
      required: true,
    },

    quantity: {
      type: Number,
      required: true,
    },

    stockAfter: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const StockHistory = mongoose.model(
  "StockHistory",
  stockHistorySchema
);

export default StockHistory;