const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller");

router.get("/users", userController.getAllUsers);
router.post("/users", userController.createUser);
router.post("/register", userController.registerUser);
router.get("/profile", userController.getProfile);
router.post("/login", userController.login);

module.exports = router;
