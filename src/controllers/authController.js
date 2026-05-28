const { registerSchema, loginSchema } = require("../validations/auth");
const { hashPassword, comparePassword } = require("../utils/password");
const { signAccessToken, signRefreshToken } = require("../utils/jwt");
const userModel = require("../models/userModel");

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

    return res.status(201).json({ user, accessToken, refreshToken });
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

    return res.json({
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
      accessToken,
      refreshToken
    });
  } catch (err) {
    return next(err);
  }
};

const refresh = async (req, res) => {
  return res.json({ message: "Refresh endpoint placeholder" });
};

module.exports = { register, login, refresh };
