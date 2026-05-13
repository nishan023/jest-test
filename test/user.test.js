const app = require("../src/app.js");
const request = require("supertest");

describe("GET /", () => {

  // Test root route
  it("should return welcome message", async () => {

    // Send GET request
    const response = await request(app).get("/");

    // Check status code
    expect(response.status).toBe(200);

    // Check response body
    expect(response.body).toEqual({
      message: "Hello,This is a simple test API!"
    });

  });

});

describe("GET /users", () => {

  // Test users endpoint
  it("should return list of users", async () => {

    // Send GET request
    const response = await request(app).get("/users");

    // Check status code
    expect(response.status).toBe(200);

    // Check exact response data
    expect(response.body).toEqual([
      { id: 1, name: "Nishan" },
      { id: 2, name: "Roman Reigns" },
      { id: 3, name: "Brock Lesnar" },
    ]);

    // Check response is array
    expect(Array.isArray(response.body)).toBe(true);

  });

});