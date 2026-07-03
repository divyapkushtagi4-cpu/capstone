import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    ride: { type: mongoose.Schema.Types.ObjectId, ref: "Ride", required: true, index: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    stripePaymentIntentId: { type: String, required: true, unique: true, trim: true },
    status: {
      type: String,
      enum: ["requires_payment_method", "requires_confirmation", "processing", "succeeded", "failed", "refunded"],
      default: "requires_payment_method"
    },
    amount: { type: Number, required: true, min: 0 },
    currency: { type: String, default: "inr", lowercase: true, minlength: 3, maxlength: 3 }
  },
  { timestamps: true }
);

export default mongoose.model("Transaction", transactionSchema);
