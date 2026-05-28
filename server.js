const http = require("http");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimiter = require("./src/middleware/rateLimiter");
const cookieParser = require("cookie-parser");
const errorHandler = require("./src/middleware/errorHandler");
const env = require("./src/config/env");
const registerRoutes = require("./src/routes");
const { initSockets } = require("./src/sockets");
const refreshTokenModel = require("./src/models/refreshTokenModel");

const app = express();
const server = http.createServer(app);

app.use(cors({ origin: env.CLIENT_ORIGIN, credentials: true }));
app.use(helmet());
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));
app.use(rateLimiter);

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "GyaanChakra API" });
});

registerRoutes(app);
app.use(errorHandler);
// Initialize sockets and start the server only when not running under tests
if (process.env.NODE_ENV !== "test") {
  initSockets(server);

  server.listen(env.PORT, () => {
    console.log(`API running on port ${env.PORT}`);
    // Periodic cleanup of expired refresh tokens (once per hour)
    try {
      setInterval(() => {
        refreshTokenModel.deleteExpiredTokens().catch((err) => console.error("Error cleaning expired tokens:", err));
      }, 1000 * 60 * 60);
    } catch (err) {
      console.error("Failed to schedule refresh token cleanup", err);
    }
  });
}

module.exports = { app, server };
