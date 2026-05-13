const { calculateTotal, getUsers } = require("../../src/services/user.service");

jest.mock("../../src/services/user.service", () => {
    const originalModule = jest.requireActual("../../src/services/user.service");
    return {
        ...originalModule,
        getUsers: jest.fn(),
    };
});

test("should mock users", () => {
    // Fake return value
    getUsers.mockReturnValue([
        { id: 99, name: "Fake User" }
    ]);

    const users = getUsers();

    expect(users[0].name).toBe("Fake User");
});


describe("calculateTotal", () => {
    it("should calculate total correctly", () => {
        const total = calculateTotal(100, 20);
        expect(total).toBe(120);
    });
});
