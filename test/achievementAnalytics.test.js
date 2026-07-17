jest.mock("../src/config/db", () => ({
  query: jest.fn()
}));

const pool = require("../src/config/db");
const achievementService = require("../src/services/achievementService");
const analyticsService = require("../src/services/analyticsService");

describe("Achievement and analytics surfaces", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("achievement service returns an empty catalog when no rows exist", async () => {
    pool.query
      .mockResolvedValueOnce([[], []])
      .mockResolvedValueOnce([[{ cnt: 0 }], []]);

    const items = await achievementService.listAchievements({ limit: 10, offset: 0 });
    const total = await achievementService.countAchievements();

    expect(items).toEqual([]);
    expect(total).toBe(0);
  });

  test("analytics service normalizes empty-state metrics to zeros", async () => {
    pool.query.mockResolvedValueOnce([
      [
        {
          totalUsers: 0,
          totalQuizzes: 0,
          totalQuizResults: 0,
          averageQuizScore: null,
          averageQuizTimeTaken: null,
          averageProgressPercent: null,
          totalAchievements: 0,
          leaderboardEntries: 0,
          topXpTotal: null
        }
      ],
      []
    ]);

    const metrics = await analyticsService.getAnalyticsMetrics();

    expect(metrics).toEqual({
      totalUsers: 0,
      totalQuizzes: 0,
      totalQuizResults: 0,
      averageQuizScore: 0,
      averageQuizTimeTaken: 0,
      averageProgressPercent: 0,
      totalAchievements: 0,
      leaderboardEntries: 0,
      topXpTotal: 0
    });
  });
});