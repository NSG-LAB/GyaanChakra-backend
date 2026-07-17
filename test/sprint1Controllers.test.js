jest.mock("../src/models/quizModel", () => ({
  findMany: jest.fn(),
  countDocuments: jest.fn(),
  findById: jest.fn()
}));

jest.mock("../src/models/profileModel", () => ({
  findByUserId: jest.fn()
}));

jest.mock("../src/models/leaderboardModel", () => ({
  getEntries: jest.fn(),
  countEntries: jest.fn()
}));

const quizModel = require("../src/models/quizModel");
const profileModel = require("../src/models/profileModel");
const leaderboardModel = require("../src/models/leaderboardModel");

const { listQuizzes, getQuiz } = require("../src/controllers/quizController");
const { getProfile } = require("../src/controllers/profileController");
const { getLeaderboard } = require("../src/controllers/leaderboardController");

const makeRes = () => {
  const res = {};
  res.status = jest.fn(() => res);
  res.json = jest.fn(() => res);
  return res;
};

describe("Sprint 1 controllers", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("listQuizzes returns an empty paginated result", async () => {
    quizModel.findMany.mockResolvedValue([]);
    quizModel.countDocuments.mockResolvedValue(0);

    const req = { query: {} };
    const res = makeRes();

    await listQuizzes(req, res);

    expect(quizModel.findMany).toHaveBeenCalledWith({}, { limit: 20, offset: 0 });
    expect(res.json).toHaveBeenCalledWith({ items: [], total: 0, page: 1, pageSize: 20 });
  });

  test("getQuiz returns 404 when the quiz is missing", async () => {
    quizModel.findById.mockResolvedValue(null);

    const req = { params: { id: "12" } };
    const res = makeRes();

    await getQuiz(req, res);

    expect(quizModel.findById).toHaveBeenCalledWith("12");
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ error: "Quiz not found" });
  });

  test("getProfile returns 404 when the authenticated profile is missing", async () => {
    profileModel.findByUserId.mockResolvedValue(null);

    const req = { user: { id: 7 } };
    const res = makeRes();

    await getProfile(req, res);

    expect(profileModel.findByUserId).toHaveBeenCalledWith(7);
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ error: "Profile not found" });
  });

  test("getLeaderboard returns an empty ordered list", async () => {
    leaderboardModel.getEntries.mockResolvedValue([]);
    leaderboardModel.countEntries.mockResolvedValue(0);

    const req = { query: {} };
    const res = makeRes();

    await getLeaderboard(req, res);

    expect(leaderboardModel.getEntries).toHaveBeenCalledWith({ timeframe: "all", limit: 50, offset: 0 });
    expect(res.json).toHaveBeenCalledWith({ items: [], total: 0, limit: 50, offset: 0, timeframe: "all" });
  });
});