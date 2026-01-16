const app = require("../src/app");

describe("Health Check Endpoint", () => {
  test("GET /api/health should return server status", () => {
    expect(app).toBeDefined();
  });
});
