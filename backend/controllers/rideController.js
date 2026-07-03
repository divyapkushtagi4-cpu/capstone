import Ride from "../models/Ride.js";
import User from "../models/User.js";

const tierBaseFare = {
  "Nova Air": 49,
  "Nova Luxe": 89,
  "Nova Plaid": 129
};

const tierPerKm = {
  "Nova Air": 18,
  "Nova Luxe": 28,
  "Nova Plaid": 42
};

const calculateFare = (vehicleTier, multiplier, distanceKm = 1) => {
  const baseFare = tierBaseFare[vehicleTier] || tierBaseFare["Nova Air"];
  const perKm = tierPerKm[vehicleTier] || tierPerKm["Nova Air"];
  return Math.ceil((baseFare + perKm * distanceKm) * multiplier);
};

export const findNearbyDrivers = ({ coordinates, maxDistance = 5000, vehicleTier }) =>
  User.find({
    role: "driver",
    isOnline: true,
    verificationStatus: "verified",
    ...(vehicleTier ? { vehicleTier } : {}),
    currentLocation: {
      $near: {
        $geometry: { type: "Point", coordinates },
        $maxDistance: maxDistance
      }
    }
  })
    .select("name rating vehicleTier currentLocation")
    .limit(12);

export const estimateFare = (req, res) => {
  const { vehicleTier, dynamicPricingMultiplier = 1, distanceKm = 1 } = req.validated.body;
  res.json({
    currency: "INR",
    fare: calculateFare(vehicleTier, dynamicPricingMultiplier, distanceKm),
    distanceKm
  });
};

export const requestRide = async (req, res, next) => {
  try {
    const { pickup, dropoff, vehicleTier, dynamicPricingMultiplier = 1, distanceKm = 1, scheduledAt } = req.validated.body;
    const fare = calculateFare(vehicleTier, dynamicPricingMultiplier, distanceKm);

    const ride = await Ride.create({
      rider: req.user._id,
      pickup,
      dropoff,
      fare,
      distanceKm,
      scheduledAt,
      vehicleTier,
      dynamicPricingMultiplier,
      status: "requested"
    });

    const nearbyDrivers = await findNearbyDrivers({
      coordinates: pickup.coordinates,
      vehicleTier
    });

    req.app.get("io")?.to(nearbyDrivers.map((driver) => `driver:${driver._id}`)).emit("rideRequest", {
      ride,
      rider: { id: req.user._id, name: req.user.name },
      expiresInSeconds: 30
    });

    res.status(201).json({ ride, nearbyDrivers });
  } catch (error) {
    next(error);
  }
};

export const myRides = async (req, res, next) => {
  try {
    const query = req.user.role === "driver" ? { driver: req.user._id } : { rider: req.user._id };
    const rides = await Ride.find(query).sort({ createdAt: -1 }).limit(25);
    res.json({ rides });
  } catch (error) {
    next(error);
  }
};
