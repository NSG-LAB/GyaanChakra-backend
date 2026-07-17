jest.mock("../src/services/adminService", () => ({
  getAdminSummary: jest.fn()
}));

jest.mock("../src/services/aiService", () => ({
  getAssistantResponse: jest.fn()
}));

const adminService = require("../src/services/adminService");
const aiService = require("../src/services/aiService");

const { getAdminSummary } = require("../src/controllers/adminController");
const { getAssistant } = require("../src/controllers/aiController");
const auth = require("../src/middleware/auth");
const { requireRole } = require("../src/middleware/auth");

const makeRes = () => {
  const res = {};
  res.status = jest.fn(() => res);
  res.json = jest.fn(() => res);
  return res;
};

describe("Sprint 4 controllers and auth guard", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("admin summary returns structured metrics", async () => {
    adminService.getAdminSummary.mockResolvedValue({
      totalUsers: 10,
      totalQuizzes: 4,
      totalCodingChallenges: 8,
      totalRooms: 2,
      totalAchievements: 6,
      totalQuizResults: 11,
      activeRefreshTokens: 3
    });

    const res = makeRes();
    await getAdminSummary({}, res);

    expect(res.json).toHaveBeenCalledWith({
      summary: {
        totalUsers: 10,
        totalQuizzes: 4,
        totalCodingChallenges: 8,
        totalRooms: 2,
        totalAchievements: 6,
        totalQuizResults: 11,
        activeRefreshTokens: 3
      }
    });
  });

  test("assistant returns fallback guidance when no AI backend exists", async () => {
    aiService.getAssistantResponse.mockResolvedValue({
      message: "Fallback guidance for: coding loops",
      suggestions: ["Break the problem into input, output, and edge cases."],
      context: {},
      source: "fallback"
    });

    const res = makeRes();
    await getAssistant({ body: { prompt: "coding loops" } }, res);

    expect(res.json).toHaveBeenCalledWith({
      message: "Fallback guidance for: coding loops",
      suggestions: ["Break the problem into input, output, and edge cases."],
      context: {},
      source: "fallback"
    });
  });

  test("requireRole blocks non-admin users", () => {
    const res = makeRes();
    const next = jest.fn();

    requireRole("admin")({ user: { role: "student" } }, res, next);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(next).not.toHaveBeenCalled();
  });

  test("requireRole allows admin users", () => {
    const res = makeRes();
    const next = jest.fn();

    requireRole("admin")({ user: { role: "admin" } }, res, next);

    expect(next).toHaveBeenCalled();
  });
});