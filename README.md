# Node.js Express API Testing Project

This project demonstrates a comprehensive approach to testing a Node.js and Express application, covering unit, integration, and end-to-end (E2E) tests using Jest and Supertest.

## Project Structure

The project follows a standard structure for Node.js applications:

```
project/
│
├── src/
│   ├── routes/
│   │   └── user.routes.js      # API routes
│   ├── controllers/
│   │   └── user.controller.js  # Route handlers
│   ├── services/
│   │   └── user.service.js     # Business logic
│   └── models/
│       └── user.model.js       # Data models (mocked)
│
├── tests/
│   ├── unit/
│   │   └── user.service.test.js # Unit tests for services
│   │
│   ├── integration/
│   │   └── user.api.test.js     # Integration tests for API endpoints
│   │
│   └── e2e/
│       └── auth.e2e.test.js       # E2E tests for user flows
│
├── .gitignore
├── package.json
└── README.md
```

## Getting Started

1.  **Install dependencies:**
    ```bash
    npm install
    ```
2.  **Start the server:**
    ```bash
    npm start
    ```
3.  **Run tests:**
    ```bash
    npm test
    ```

## Functions Overview

Here is a breakdown of the main functions used in this project:

| File                       | Function         | Description                                                               |
| -------------------------- | ---------------- | ------------------------------------------------------------------------- |
| `user.controller.js`       | `getAllUsers`    | Handles the `GET /users` request to fetch all users.                      |
| `user.controller.js`       | `createUser`     | Handles the `POST /users` request to create a new user.                   |
| `user.controller.js`       | `registerUser`   | Handles the `POST /register` request, validating input for user registration. |
| `user.controller.js`       | `getProfile`     | Handles the `GET /profile` request, checking for an authorization token.  |
| `user.controller.js`       | `login`          | Handles the `POST /login` request to authenticate a user and issue a token. |
| `user.service.js`          | `getUsers`       | Returns a static list of users.                                           |
| `user.service.js`          | `createUser`     | Simulates creating a user and returning the created user data.            |
| `user.service.js`          | `calculateTotal` | A simple utility function to calculate the sum of two numbers.            |

---

## Jest `expect` Matchers

Jest provides a set of "matcher" functions that let you validate values in different ways. The `expect` function gives you access to these matchers. Here are some of the common matchers used in this project:

| Matcher            | Description                                                                                             | Example                                                              |
| ------------------ | ------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `.toBe(value)`     | Checks for strict equality (`===`). It's used for comparing primitive values like numbers, strings, and booleans. | `expect(response.status).toBe(200);`                                 |
| `.toEqual(value)`  | Recursively checks every field of an object or array. It's used for comparing objects and arrays.         | `expect(response.body).toEqual([{ id: 1, name: "Nishan" }]);`         |
| `.toMatchObject(object)` | Checks if an object contains a specific set of properties. It's useful for checking a subset of an object's properties. | `expect(response.body.user).toMatchObject({ name: "John" });`       |
| `.toContainEqual(item)` | Checks if an array contains a specific item (object or primitive). It performs a deep equality check for objects. | `expect(response.body).toContainEqual({ id: 1, name: "Nishan" });` |
| `.toBeDefined()`   | Checks that a variable is not `undefined`.                                                              | `expect(loginResponse.body.token).toBeDefined();`                    |
| `.toBe(true)`      | A common pattern to check for a boolean `true` value, often used with helper functions.                 | `expect(Array.isArray(response.body)).toBe(true);`                   |

---

## Mock Testing Explained

**Mocking** is a technique used in testing where you replace parts of your application with "fake" or "mock" implementations. This is especially useful when you want to isolate the code you are testing from its dependencies.

### Why Use Mocking?

1.  **Isolation**: It allows you to test a piece of code (like a controller) in isolation without needing to rely on other parts of the system (like a database or an external API). This makes tests more predictable and focused.
2.  **Control**: You can control the behavior of the mock. For example, you can make a mock function return a specific value, throw an error, or resolve a promise with a certain result. This allows you to test various scenarios, including edge cases and error conditions.
3.  **Speed**: Real database or network calls can be slow. Mocks are in-memory and execute instantly, making your test suite run much faster.
4.  **Avoid Side Effects**: It prevents tests from having unintended side effects, like writing to a real database or sending actual emails.

### How It's Used in This Project

In our unit test file, `test/unit/user.service.test.js`, we mock the `user.service.js` module.

```javascript
// test/unit/user.service.test.js

const { calculateTotal, getUsers } = require("../../src/services/user.service");

// Here we tell Jest to mock the user.service module.
jest.mock("../../src/services/user.service", () => {
    // We get the original module...
    const originalModule = jest.requireActual("../../src/services/user.service");
    // ...and return it, but we override the 'getUsers' function with a Jest mock function.
    return {
        ...originalModule,
        getUsers: jest.fn(),
    };
});

test("should mock users", () => {
    // We define a "fake" return value for our mocked 'getUsers' function.
    getUsers.mockReturnValue([
        { id: 99, name: "Fake User" }
    ]);

    // When we call getUsers(), it returns our fake data, not the real data from the service.
    const users = getUsers();

    // We can then assert that our mock was used correctly.
    expect(users[0].name).toBe("Fake User");
});
```

In this example:
- `jest.mock(...)` intercepts the `require` call for `user.service.js` and replaces it with our mock implementation.
- We use `jest.fn()` to create a mock function for `getUsers`.
- `getUsers.mockReturnValue([...])` tells the mock function what to return when it's called.

This allows us to test components that depend on `getUsers` without actually calling the real `getUsers` function, giving us full control over the test environment.
