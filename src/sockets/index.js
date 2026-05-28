const { Server } = require("socket.io");
const env = require("../config/env");

const initSockets = (server) => {
  const io = new Server(server, {
    cors: { origin: env.CLIENT_ORIGIN, methods: ["GET", "POST"] }
  });

  io.on("connection", (socket) => {
    socket.on("room:join", ({ roomId, userId }) => {
      socket.join(roomId);
      io.to(roomId).emit("room:update", { userId, status: "joined" });
    });

    socket.on("quiz:score", ({ roomId, score }) => {
      io.to(roomId).emit("quiz:score:update", { score });
    });

    socket.on("disconnect", () => {
      socket.emit("room:update", { status: "left" });
    });
  });
};

module.exports = { initSockets };
