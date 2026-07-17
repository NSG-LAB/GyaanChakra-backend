const { Server } = require("socket.io");
const env = require("../config/env");
const { verifyAccessToken } = require("../utils/jwt");

const getRoomKey = (payload = {}) => payload.room_code || payload.roomCode || payload.roomId || payload.room_id;

const emitRoomUpdate = (io, roomKey, userId, status) => {
  if (!roomKey) return;
  io.to(roomKey).emit("room:update", { roomCode: roomKey, userId, status });
};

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
    socket.on("room:join", (payload = {}) => {
      const roomKey = getRoomKey(payload);
      if (!roomKey) return;

      socket.join(roomKey);
      emitRoomUpdate(io, roomKey, socket.user.id, "joined");
    });

    socket.on("room:score", (payload = {}) => {
      const roomKey = getRoomKey(payload);
      if (!roomKey) return;

      io.to(roomKey).emit("room:score", {
        roomCode: roomKey,
        userId: socket.user.id,
        score: payload.score
      });
    });

    socket.on("quiz:score", (payload = {}) => {
      const roomKey = getRoomKey(payload);
      if (!roomKey) return;

      io.to(roomKey).emit("quiz:score:update", {
        roomCode: roomKey,
        userId: socket.user.id,
        score: payload.score
      });
    });

    socket.on("disconnect", () => {
      const rooms = Array.from(socket.rooms).filter((r) => r !== socket.id);
      rooms.forEach((roomId) => {
        emitRoomUpdate(io, roomId, socket.user?.id || null, "left");
      });
    });
  });
};

module.exports = { initSockets };
