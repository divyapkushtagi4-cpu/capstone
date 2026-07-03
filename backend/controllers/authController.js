import User from "../models/User.js";
import { setAuthCookie, signToken } from "../utils/token.js";

const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  walletBalance: user.walletBalance,
  verificationStatus: user.verificationStatus
});

export const register = async (req, res, next) => {
  try {
    const { name, email, password, role, phone } = req.validated.body;
    const existing = await User.findOne({ email });

    if (existing) {
      return res.status(409).json({ message: "Email is already registered." });
    }

    const user = await User.create({ name, email, password, role, phone });
    const token = signToken(user._id);
    setAuthCookie(res, token);

    res.status(201).json({ user: publicUser(user) });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.validated.body;
    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const token = signToken(user._id);
    setAuthCookie(res, token);

    res.json({ user: publicUser(user) });
  } catch (error) {
    next(error);
  }
};

export const logout = (_req, res) => {
  res.clearCookie("ubernova_token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
  });
  res.json({ message: "Logged out." });
};

export const me = (req, res) => {
  res.json({ user: publicUser(req.user) });
};
