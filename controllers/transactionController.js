import mongoose from "mongoose";
import Transaction from "../models/Transaction.js";
import User from "../models/User.js";

// Create transaction
export const createTransaction = async (req, res) => {
  try {
    const tx = await Transaction.create(req.body);
    res.status(201).json({ msg: "Transaction created", tx });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all transactions
export const getTransactions = async (req, res) => {
  try {
    const txs = await Transaction.find();
    res.json(txs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update transaction
export const updateTransaction = async (req, res) => {
  try {
    const { status } = req.body;
    const tx = await Transaction.findByIdAndUpdate(req.params.id, { status }, { new: true });

    // Update TrustScore logic safely
    if (status === "completed" && tx) {
      const ids = [
        { id: tx.buyer, score: 2 },
        { id: tx.vendor, score: 2 },
        { id: tx.transporter, score: 1 },
      ];

      for (const entry of ids) {
        if (mongoose.isValidObjectId(entry.id)) {
          await User.updateOne({ _id: entry.id }, { $inc: { trustScore: entry.score } });
        } else {
          console.warn(`⚠️ Skipped invalid ObjectId: ${entry.id}`);
        }
      }
    }

    res.json({ msg: "Transaction updated", tx });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
