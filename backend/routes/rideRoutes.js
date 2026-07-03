import express from "express";
import { z } from "zod";
import { estimateFare, myRides, requestRide } from "../controllers/rideController.js";
import { authorizeRoles, protectRoute } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";

const router = express.Router();

const pointSchema = z.object({
  type: z.literal("Point").default("Point"),
  coordinates: z.tuple([z.number().min(-180).max(180), z.number().min(-90).max(90)]),
  address: z.string().max(160).optional()
});

const rideRequestSchema = z.object({
  body: z.object({
    pickup: pointSchema,
    dropoff: pointSchema,
    vehicleTier: z.enum(["Nova Luxe", "Nova Air", "Nova Plaid"]),
    distanceKm: z.number().min(0.1).max(500).default(1),
    scheduledAt: z.coerce.date().default(() => new Date()),
    dynamicPricingMultiplier: z.number().min(1).max(5).default(1)
  })
});

router.post("/estimate", protectRoute, authorizeRoles(["rider"]), validate(rideRequestSchema), estimateFare);
router.post("/", protectRoute, authorizeRoles(["rider"]), validate(rideRequestSchema), requestRide);
router.get("/mine", protectRoute, myRides);

export default router;
