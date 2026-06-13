const express = require("express");
const User = require("../models/User");
const router = express.Router();
router.post("/register", async (req, res) => {
  const { name, email, password, bio, gender } = req.body;
  const user = new User({
    name,
    email,
    password: hashed,
    bio,
    gender
  });

  await user.save();
  res.json({ message: "User created" });
})
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      email: email,
      password: password
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    res.json({
      success: true,
      message: "Login successful",
      user: user
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});
router.get("/", async (req, res) => {
  const users = await User.find();
  res.json(users);
});
router.put("/:id", async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "User updated" });
});
router.delete("/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
});

module.exports = router;