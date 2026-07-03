import mongoose from "mongoose";

const pointSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["Point"], default: "Point", required: true },
    coordinates: {
      type: [Number],
      required: true,
      validate: {
        validator: (value) =>
          value.length === 2 &&
          value[0] >= -180 &&
          value[0] <= 180 &&
          value[1] >= -90 &&
          value[1] <= 90,
        message: "Coordinates must be [longitude, latitude]."
      }
    },
    address: { type: String, trim: true, maxlength: 160 }
  },
  { _id: false }
);

const rideSchema = new mongoose.Schema(
  {
    rider: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    driver: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true },
    pickup: { type: pointSchema, required: true, index: "2dsphere" },
    dropoff: { type: pointSchema, required: true },
    fare: { type: Number, required: true, min: 0 },
    distanceKm: { type: Number, required: true, min: 0 },
    scheduledAt: { type: Date, required: true },
    status: {
      type: String,
      enum: ["requested", "accepted", "ongoing", "completed", "cancelled"],
      default: "requested",
      index: true
    },
    dynamicPricingMultiplier: { type: Number, default: 1, min: 1, max: 5 },
    vehicleTier: { type: String, enum: ["Nova Luxe", "Nova Air", "Nova Plaid"], required: true },
    rejectedDrivers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    acceptedAt: Date,
    startedAt: Date,
    completedAt: Date
  },
  { timestamps: true }
);

export default mongoose.model("Ride", rideSchema);
