const request = require("supertest");
const app = require("../../src/app");

describe("GET /users", () => {
    it("should return all users", async () => {
        const response = await request(app).get("/users");
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBe(2);
        expect(response.body).toContainEqual({
            id: 1,
            name: "Nishan"
        });
    });
});

describe("POST /users", () => {
    it("should create a new user", async () => {
        const newUser = {
            name: "John"
        };
        const response = await request(app)
            .post("/users")
            .send(newUser);
        expect(response.status).toBe(201);
        expect(response.body.message).toBe("User created");
        expect(response.body.user).toMatchObject(newUser);
    });
});

describe("POST /register", () => {
    it("should return 400 if name is missing", async () => {
        const response = await request(app)
            .post("/register")
            .send({ email: "test@test.com", password: "password" });
        expect(response.status).toBe(400);
        expect(response.body.message).toBe("Name is required");
    });
});

describe("GET /profile", () => {
    it("should return 401 if token missing", async () => {
        const response = await request(app)
            .get("/profile");
        expect(response.status).toBe(401);
        expect(response.body.message).toBe("Unauthorized");
    });

    it("should allow access with token", async () => {
        const response = await request(app)
            .get("/profile")
            .set("Authorization", "Bearer mytoken");
        expect(response.status).toBe(200);
    });
});
