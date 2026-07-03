import jwt from "jsonwebtoken";
import Ride from "../models/Ride.js";
import User from "../models/User.js";

const socketUsers = new Map();

export const registerRideSockets = (io) => {
  io.engine.on("connection_error", (err) => {
    console.error("Socket connection error:", err.message);
  });

  io.use(async (socket, next) => {
    try {
      const rawCookie = socket.handshake.headers.cookie || "";
      const cookieToken = rawCookie
        .split(";")
        .map((cookie) => cookie.trim())
        .find((cookie) => cookie.startsWith("ubernova_token="))
        ?.split("=")[1];
      const token = socket.handshake.auth?.token || cookieToken;

      if (!token) return next(new Error("Authentication required."));

      const decoded = jwt.verify(decodeURIComponent(token), process.env.JWT_SECRET);
      const user = await User.findById(decoded.id).select("-password");
      if (!user) return next(new Error("User not found."));

      socket.user = user;
      next();
    } catch (_error) {
      next(new Error("Invalid socket token."));
    }
  });

  io.on("connection", (socket) => {
    socketUsers.set(String(socket.user._id), socket.id);
    socket.join(`${socket.user.role}:${socket.user._id}`);

    socket.on("updateLocation", async ({ coordinates }) => {
      if (socket.user.role !== "driver") return;

      const location = { type: "Point", coordinates };
      await User.findByIdAndUpdate(socket.user._id, {
        isOnline: true,
        currentLocation: location
      });

      socket.broadcast.emit("driverLocationUpdated", {
        driverId: socket.user._id,
        location
      });
    });

    socket.on("ride:accept", async ({ rideId }, callback) => {
      if (socket.user.role !== "driver") return callback?.({ ok: false, message: "Drivers only." });

      const ride = await Ride.findOneAndUpdate(
        { _id: rideId, status: "requested", driver: { $exists: false } },
        { driver: socket.user._id, status: "accepted", acceptedAt: new Date() },
        { new: true }
      );

      if (!ride) return callback?.({ ok: false, message: "Ride is no longer available." });

      io.to(`rider:${ride.rider}`).emit("rideAccepted", { ride, driver: socket.user });
      io.to(`driver:${socket.user._id}`).emit("rideAccepted", { ride });
      callback?.({ ok: true, ride });
    });

    socket.on("ride:reject", async ({ rideId }) => {
      if (socket.user.role !== "driver") return;

      await Ride.findByIdAndUpdate(rideId, {
        $addToSet: { rejectedDrivers: socket.user._id }
      });
    });

    socket.on("disconnect", async () => {
      socketUsers.delete(String(socket.user._id));
      if (socket.user.role === "driver") {
        await User.findByIdAndUpdate(socket.user._id, { isOnline: false });
      }
    });
  });

  return socketUsers;
};
