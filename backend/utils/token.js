import jwt from "jsonwebtoken";

export const signToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d"
  });

export const setAuthCookie = (res, token) => {
  const expiresDays = Number(process.env.COOKIE_EXPIRES_DAYS || 7);

  res.cookie("ubernova_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    expires: new Date(Date.now() + expiresDays * 24 * 60 * 60 * 1000)
  });
};
