const express = require("express");
const router = express.Router();
const authModel = require("../model/auth.model");

// Register User
router.post("/register", async (req, res) => {
  const { username, password } = req.body;
  const user = await authModel.create({ username, password });
  res.status(201).json({
    message: "User Registered Successfully",
    user,
  });
});

// Login User
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await authModel.findOne({
    username: username,
  });
  if (!user) {
    return res.status(401).json({ message: "User not found" });
  }
  const isPasswordValid = user.password === password;
  if (!isPasswordValid) {
    return res.status(401).json({ message: "Invalid Password" });
  }
  res.status(200).json({ message: "Login Successful", user });
});

module.exports = router;
