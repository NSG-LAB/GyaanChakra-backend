const authControllerPath = "../src/controllers/authController";

jest.mock("../src/validations/auth", () => ({
  registerSchema: { validate: (body) => ({ value: body, error: null }) },
  loginSchema: { validate: (body) => ({ value: body, error: null }) }
}));

jest.mock("../src/utils/password", () => ({
  hashPassword: jest.fn(async (p) => `hashed-${p}`),
  comparePassword: jest.fn(async (p, h) => h === `hashed-${p}`)
}));

jest.mock("../src/utils/jwt", () => ({
  signAccessToken: jest.fn((p) => `access-${p.id}`),
  signRefreshToken: jest.fn((p) => `refresh-${p.id}`),
  verifyRefreshToken: jest.fn((t) => {
    if (t.startsWith("refresh-")) return { id: parseInt(t.split("-")[1], 10) };
    throw new Error("invalid");
  })
}));

const userModel = require("../src/models/userModel");
const refreshTokenModel = require("../src/models/refreshTokenModel");

userModel.findByEmail = jest.fn();
userModel.createUser = jest.fn();
userModel.findById = jest.fn();

refreshTokenModel.saveToken = jest.fn();
refreshTokenModel.findByToken = jest.fn();
refreshTokenModel.revokeToken = jest.fn();

const { register, login, refresh, logout } = require(authControllerPath);

const makeRes = () => {
  const res = {};
  res.status = jest.fn(() => res);
  res.json = jest.fn(() => res);
  res.cookie = jest.fn(() => res);
  res.clearCookie = jest.fn(() => res);
  return res;
};

describe("Auth Controller", () => {
  beforeEach(() => jest.clearAllMocks());

  test("register - creates user and sets cookie", async () => {
    const req = { body: { name: "A", email: "a@x.com", password: "pass" } };
    userModel.findByEmail.mockResolvedValue(null);
    userModel.createUser.mockResolvedValue({ id: 1, name: "A", email: "a@x.com", role: "student" });
    const res = makeRes();
    await register(req, res, jest.fn());
    expect(userModel.findByEmail).toHaveBeenCalledWith("a@x.com");
    expect(userModel.createUser).toHaveBeenCalled();
    expect(refreshTokenModel.saveToken).toHaveBeenCalled();
    expect(res.cookie).toHaveBeenCalledWith("refreshToken", expect.any(String), expect.any(Object));
    expect(res.status).toHaveBeenCalledWith(201);
  });

  test("login - returns access token and sets cookie", async () => {
    const req = { body: { email: "a@x.com", password: "pass" } };
    userModel.findByEmail.mockResolvedValue({ id: 2, name: "B", email: "a@x.com", password_hash: "hashed-pass", role: "student" });
    const res = makeRes();
    await login(req, res, jest.fn());
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ user: expect.any(Object), accessToken: expect.any(String) }));
    expect(res.cookie).toHaveBeenCalled();
  });

  test("refresh - rotates token and returns new access token", async () => {
    const req = { cookies: { refreshToken: "refresh-2" } };
    refreshTokenModel.findByToken.mockResolvedValue({ token: "refresh-2", revoked: false });
    userModel.findById.mockResolvedValue({ id: 2, name: "B", email: "b@x.com", role: "student" });
    const res = makeRes();
    await refresh(req, res, jest.fn());
    expect(refreshTokenModel.findByToken).toHaveBeenCalledWith("refresh-2");
    expect(refreshTokenModel.revokeToken).toHaveBeenCalledWith("refresh-2");
    expect(refreshTokenModel.saveToken).toHaveBeenCalled();
    expect(res.cookie).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ accessToken: expect.any(String) }));
  });

  test("logout - revokes token and clears cookie", async () => {
    const req = { cookies: { refreshToken: "refresh-2" } };
    const res = makeRes();
    await logout(req, res, jest.fn());
    expect(refreshTokenModel.revokeToken).toHaveBeenCalledWith("refresh-2");
    expect(res.clearCookie).toHaveBeenCalledWith("refreshToken", expect.any(Object));
  });
});
