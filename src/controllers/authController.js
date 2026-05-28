const { registerSchema, loginSchema } = require("../validations/auth");
const { hashPassword, comparePassword } = require("../utils/password");
const { signAccessToken, signRefreshToken, verifyRefreshToken } = require("../utils/jwt");
const userModel = require("../models/userModel");
const refreshTokenModel = require("../models/refreshTokenModel");
const env = require("../config/env");
const { parseDurationToMs, msToMySQLDateTime } = require("../utils/time");

const register = async (req, res, next) => {
  try {
    const { value, error } = registerSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.message });
    }

    const existing = await userModel.findByEmail(value.email);
    if (existing) {
      return res.status(409).json({ message: "User already exists" });
    }

    const passwordHash = await hashPassword(value.password);
    const user = await userModel.createUser({
      name: value.name,
      email: value.email,
      passwordHash
    });

    const accessToken = signAccessToken({ id: user.id, role: user.role });
    const refreshToken = signRefreshToken({ id: user.id, role: user.role });

    // Save refresh token for rotation / revocation
    // Calculate expiresAt from JWT_REFRESH_EXPIRES_IN (simple approach: leave null)
    // Calculate expiry for refresh token and persist
    const expiresMs = parseDurationToMs(env.JWT_REFRESH_EXPIRES_IN) || 7 * 24 * 60 * 60 * 1000;
    const expiresAt = msToMySQLDateTime(expiresMs);
    await refreshTokenModel.saveToken({ userId: user.id, token: refreshToken, expiresAt });

    // Set refresh token as httpOnly cookie
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: expiresMs
    });

    return res.status(201).json({ user, accessToken });
  } catch (err) {
    return next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { value, error } = loginSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.message });
    }

    const user = await userModel.findByEmail(value.email);
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isValid = await comparePassword(value.password, user.password_hash);
    if (!isValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const accessToken = signAccessToken({ id: user.id, role: user.role });
    const refreshToken = signRefreshToken({ id: user.id, role: user.role });


    const expiresMs2 = parseDurationToMs(env.JWT_REFRESH_EXPIRES_IN) || 7 * 24 * 60 * 60 * 1000;
    const expiresAt2 = msToMySQLDateTime(expiresMs2);
    await refreshTokenModel.saveToken({ userId: user.id, token: refreshToken, expiresAt: expiresAt2 });
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: expiresMs2
    });

    return res.json({
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
      accessToken
    });
  } catch (err) {
    return next(err);
  }
};

const refresh = async (req, res, next) => {
  try {
    // Prefer cookie for refresh token
    const refreshToken = req.cookies && req.cookies.refreshToken ? req.cookies.refreshToken : req.body.refreshToken;
    if (!refreshToken) return res.status(400).json({ message: "Missing refreshToken" });

    let payload;
    try {
      payload = verifyRefreshToken(refreshToken);
    } catch (err) {
      return res.status(401).json({ message: "Invalid or expired refresh token" });
    }

    // Check token exists and not revoked
    const stored = await refreshTokenModel.findByToken(refreshToken);
    if (!stored || stored.revoked) {
      return res.status(401).json({ message: "Refresh token revoked or not found" });
    }

    const user = await userModel.findById(payload.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Revoke current refresh token (rotation)
    await refreshTokenModel.revokeToken(refreshToken);

    const newAccessToken = signAccessToken({ id: user.id, role: user.role });
    const newRefreshToken = signRefreshToken({ id: user.id, role: user.role });

    const expiresMs3 = parseDurationToMs(env.JWT_REFRESH_EXPIRES_IN) || 7 * 24 * 60 * 60 * 1000;
    const expiresAt3 = msToMySQLDateTime(expiresMs3);
    await refreshTokenModel.saveToken({ userId: user.id, token: newRefreshToken, expiresAt: expiresAt3 });

    // Set new refresh token cookie
    res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: expiresMs3
    });

    return res.json({ accessToken: newAccessToken });
  } catch (err) {
    return next(err);
  }
};

const logout = async (req, res, next) => {
  try {
    const refreshToken = req.cookies && req.cookies.refreshToken ? req.cookies.refreshToken : null;
    if (refreshToken) {
      await refreshTokenModel.revokeToken(refreshToken);
    }
    res.clearCookie("refreshToken", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" });
    return res.json({ message: "Logged out" });
  } catch (err) {
    return next(err);
  }
};

module.exports = { register, login, refresh, logout };

