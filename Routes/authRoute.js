const express = require("express");
const authRoute = express.Router();
const authController = require("../Controllers/authController");

authRoute.post("/signup", authController.signup);
authRoute.post("/login", authController.login);
authRoute.get("/users", authController.getAllUsers);

module.exports = authRoute;