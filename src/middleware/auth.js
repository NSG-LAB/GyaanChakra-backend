const { verifyAccessToken } = require("../utils/jwt");

const auth = (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header) {
      return res.status(401).json({ message: "Missing authorization header" });
    }

    const token = header.replace("Bearer ", "");
    req.user = verifyAccessToken(token);
    return next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

const requireRole = (...allowedRoles) => (req, res, next) => {
  const role = req.user && req.user.role;
  if (!role || !allowedRoles.includes(role)) {
    return res.status(403).json({ message: "Forbidden" });
  }

  return next();
};

module.exports = auth;
module.exports.requireRole = requireRole;
