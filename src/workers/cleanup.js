const refreshTokenModel = require("../models/refreshTokenModel");

const runCleanup = async () => {
  try {
    console.log("Running expired refresh token cleanup...");
    await refreshTokenModel.deleteExpiredTokens();
    console.log("Cleanup complete");
  } catch (err) {
    console.error("Cleanup error:", err);
  }
};

if (require.main === module) {
  // Run once and exit (suitable for cron or container run-once)
  runCleanup().then(() => process.exit(0));
}

module.exports = { runCleanup };
