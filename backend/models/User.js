import bcrypt from "bcryptjs";
import mongoose from "mongoose";

const pointSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["Point"],
      default: "Point",
      required: true
    },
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
    }
  },
  { _id: false }
);

const savedLocationSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true, maxlength: 40 },
    address: { type: String, required: true, trim: true, maxlength: 160 },
    location: { type: pointSchema, required: true }
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email."]
    },
    password: { type: String, required: true, minlength: 8, select: false },
    role: { type: String, enum: ["rider", "driver", "admin"], default: "rider" },
    phone: { type: String, trim: true, maxlength: 24 },
    savedLocations: { type: [savedLocationSchema], default: [] },
    walletBalance: { type: Number, default: 0, min: 0 },
    verificationStatus: {
      type: String,
      enum: ["unverified", "pending", "verified", "rejected"],
      default: "unverified"
    },
    isOnline: { type: Boolean, default: false },
    currentLocation: { type: pointSchema, index: "2dsphere" },
    vehicleTier: { type: String, enum: ["Nova Luxe", "Nova Air", "Nova Plaid"], default: "Nova Air" },
    rating: { type: Number, default: 5, min: 1, max: 5 }
  },
  { timestamps: true }
);

userSchema.pre("save", async function hashPassword(next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = function comparePassword(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model("User", userSchema);
