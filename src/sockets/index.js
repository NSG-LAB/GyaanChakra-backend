const { Server } = require("socket.io");
const env = require("../config/env");
const { verifyAccessToken } = require("../utils/jwt");

const initSockets = (server) => {
  const io = new Server(server, {
    cors: { origin: env.CLIENT_ORIGIN, methods: ["GET", "POST"] }
  });

  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth && socket.handshake.auth.token;
      if (!token) return next(new Error("Authentication error: missing token"));
      const user = verifyAccessToken(token);
      socket.user = user;
      return next();
    } catch (err) {
      return next(new Error("Authentication error"));
    }
  });

  io.on("connection", (socket) => {
    // Join room
    socket.on("room:join", ({ roomId }) => {
      if (!roomId) return;
      socket.join(roomId);
      io.to(roomId).emit("room:update", { userId: socket.user.id, status: "joined" });
    });

    // Quiz score broadcast
    socket.on("quiz:score", ({ roomId, score }) => {
      if (!roomId) return;
      io.to(roomId).emit("quiz:score:update", { userId: socket.user.id, score });
    });

    // Clean disconnect — announce to rooms the user was part of
    socket.on("disconnect", () => {
      const rooms = Array.from(socket.rooms).filter((r) => r !== socket.id);
      rooms.forEach((roomId) => {
        io.to(roomId).emit("room:update", { userId: socket.user?.id || null, status: "left" });
      });
    });
  });
};

module.exports = { initSockets };
