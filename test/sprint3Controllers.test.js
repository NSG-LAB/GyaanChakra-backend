jest.mock("../src/models/codingModel", () => ({
  findMany: jest.fn(),
  countDocuments: jest.fn(),
  findById: jest.fn()
}));

jest.mock("../src/models/multiplayerModel", () => ({
  findMany: jest.fn(),
  countDocuments: jest.fn()
}));

const codingModel = require("../src/models/codingModel");
const multiplayerModel = require("../src/models/multiplayerModel");

const { listChallenges, getChallenge } = require("../src/controllers/codingController");
const { listRooms } = require("../src/controllers/multiplayerController");

const makeRes = () => {
  const res = {};
  res.status = jest.fn(() => res);
  res.json = jest.fn(() => res);
  return res;
};

describe("Sprint 3 controllers", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("listChallenges returns an empty paginated result", async () => {
    codingModel.findMany.mockResolvedValue([]);
    codingModel.countDocuments.mockResolvedValue(0);

    const res = makeRes();
    await listChallenges({ query: {} }, res);

    expect(codingModel.findMany).toHaveBeenCalledWith({}, { limit: 20, offset: 0 });
    expect(res.json).toHaveBeenCalledWith({ items: [], total: 0, page: 1, pageSize: 20 });
  });

  test("getChallenge returns 404 when missing", async () => {
    codingModel.findById.mockResolvedValue(null);

    const res = makeRes();
    await getChallenge({ params: { id: "3" } }, res);

    expect(codingModel.findById).toHaveBeenCalledWith("3");
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ error: "Challenge not found" });
  });

  test("listRooms returns an empty room list", async () => {
    multiplayerModel.findMany.mockResolvedValue([]);
    multiplayerModel.countDocuments.mockResolvedValue(0);

    const res = makeRes();
    await listRooms({ query: {} }, res);

    expect(multiplayerModel.findMany).toHaveBeenCalledWith({}, { limit: 25, offset: 0 });
    expect(res.json).toHaveBeenCalledWith({ items: [], total: 0, limit: 25, offset: 0 });
  });
});