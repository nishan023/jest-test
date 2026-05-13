const request = require("supertest");
const app = require("../../src/app");

describe("E2E Auth Flow", () => {
    it("should register and login", async () => {
        // Register
        await request(app)
            .post("/register")
            .send({
                name: "test",
                email: "test@gmail.com",
                password: "123456"
            });

        // Login
        const loginResponse = await request(app)
            .post("/login")
            .send({
                email: "test@gmail.com",
                password: "123456"
            });

        expect(loginResponse.status).toBe(200);
        expect(loginResponse.body.token).toBeDefined();
    });
});
