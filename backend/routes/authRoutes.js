import express from "express";
import { z } from "zod";
import { login, logout, me, register } from "../controllers/authController.js";
import { authorizeRoles, protectRoute } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";

const router = express.Router();

const registerSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(80),
    email: z.string().email(),
    password: z.string().min(8),
    role: z.enum(["rider", "driver", "admin"]).default("rider"),
    phone: z.string().max(24).optional()
  })
});

const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(8)
  })
});

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.post("/logout", logout);
router.get("/me", protectRoute, me);
router.get("/admin-check", protectRoute, authorizeRoles(["admin"]), (_req, res) => {
  res.json({ ok: true });
});

export default router;
