import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ["buyer", "vendor", "transporter"] },
  trustScore: { type: Number, default: 100 },
});

export default mongoose.model("User", userSchema);
