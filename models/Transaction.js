import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
  buyer: String,
  vendor: String,
  transporter: String,
  amount: Number,
  status: {
    type: String,
    enum: ["initiated", "shipped", "delivered", "completed"],
    default: "initiated",
  },
});

export default mongoose.model("Transaction", transactionSchema);
