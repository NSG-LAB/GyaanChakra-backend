const authRoutes = require("./auth");
const quizRoutes = require("./quizzes");
const codingRoutes = require("./coding");
const leaderboardRoutes = require("./leaderboard");
const analyticsRoutes = require("./analytics");
const multiplayerRoutes = require("./multiplayer");
const profileRoutes = require("./profiles");
const achievementRoutes = require("./achievements");
const adminRoutes = require("./admin");
const aiRoutes = require("./ai");

const registerRoutes = (app) => {
  app.use("/api/auth", authRoutes);
  app.use("/api/quizzes", quizRoutes);
  app.use("/api/coding", codingRoutes);
  app.use("/api/leaderboard", leaderboardRoutes);
  app.use("/api/analytics", analyticsRoutes);
  app.use("/api/multiplayer", multiplayerRoutes);
  app.use("/api/profiles", profileRoutes);
  app.use("/api/achievements", achievementRoutes);
  app.use("/api/admin", adminRoutes);
  app.use("/api/ai", aiRoutes);
};

module.exports = registerRoutes;
