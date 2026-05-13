const userService = require("../services/user.service");

const getAllUsers = (req, res) => {
    const users = userService.getUsers();
    res.json(users);
};

const createUser = (req, res) => {
    const user = req.body;
    res.status(201).json({
        message: "User created",
        user
    });
};

const registerUser = (req, res) => {
    const { name, email, password } = req.body;

    if (!name) {
        return res.status(400).json({
            message: "Name is required"
        });
    }

    if (!email || !password) {
        return res.status(400).json({
            message: "Email and password are required"
        });
    }

    res.status(201).json({
        message: "Registered successfully"
    });
};

const getProfile = (req, res) => {
    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }

    res.status(200).json({
        message: "Welcome User"
    });
};

const login = (req, res) => {
    const { email, password } = req.body;

    if (email === "test@gmail.com" && password === "123456") {
        return res.status(200).json({
            token: "fake-jwt-token"
        });
    }

    res.status(401).json({ message: "Invalid credentials" });
};

module.exports = {
    getAllUsers,
    createUser,
    registerUser,
    getProfile,
    login
};
