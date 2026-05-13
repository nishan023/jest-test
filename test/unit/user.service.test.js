/* You’re pulling two functions (calculateTotal and getUsers) from your service file.

These are the real implementations unless you mock them.*/

const { calculateTotal, getUsers } = require("../../src/services/user.service");

/* jest.mock(...) tells Jest: “Whenever someone imports this module, give them my mocked version instead.”

jest.requireActual(...) loads the real module so you can keep the original functions intact.

...originalModule spreads all the original exports into your mock.

Then you override only getUsers with jest.fn() (a Jest mock function).

This means calculateTotal stays real, but getUsers becomes a controllable fake.*/
jest.mock("../../src/services/user.service", () => {
  const originalModule = jest.requireActual("../../src/services/user.service");
  return {
    ...originalModule,
    getUsers: jest.fn(),
  };
});

test("should mock users", () => {
  /* You tell Jest: “Whenever getUsers() is called, don’t run the real code. Just return this fake array.”

This is useful because you don’t want to hit a database or external API in unit tests.*/
  getUsers.mockReturnValue([{ id: 99, name: "Fake User" }]);

  /* You call the mocked function.

You check that it returns exactly what you told it to return.*/
  const users = getUsers();

  expect(users[0].name).toBe("Fake User");
});

/* Since you didn’t mock calculateTotal, it runs the real implementation.

This shows how you can partially mock a module: fake some functions, keep others real.*/
describe("calculateTotal", () => {
  it("should calculate total correctly", () => {
    const total = calculateTotal(100, 20);
    expect(total).toBe(120);
  });
});
