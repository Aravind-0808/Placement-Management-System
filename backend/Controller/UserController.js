const express = require("express");
const User = require("../Model/UserModel");
const bcrypt = require("bcrypt");
const multer = require("multer");

const router = express.Router();

// Configure Multer for file upload (storing in memory)
const upload = multer({ storage: multer.memoryStorage() });

/**
 * @route POST /users/
 * @desc Register a new user
 */
router.post("/", upload.single("resume"), async (req, res) => {
  try {
    const { name, email, password, role, department } = req.body;
    let resume = null;

    // If the role is "admin", set resume to "admin"
    if (role === "admin") {
      resume = "admin";
    } else {
      resume = req.file ? req.file.buffer.toString("base64") : null; // Convert file to Base64 if not admin
    }

    // Validate required fields
    if (!name || !email || !password || !role || !department) {
      return res
        .status(400)
        .json({ message: "All fields except resume are required." });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Ensure password is valid
    if (typeof password !== "string" || password.trim() === "") {
      return res.status(400).json({ message: "Invalid password" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      department,
      resume,
    });

    res.status(201).json(newUser);
  } catch (error) {
    console.error("User Registration Error:", error);
    res
      .status(500)
      .json({ message: "Error creating user", error: error.message });
  }
});

/**
 * @route POST /users/login
 * @desc User login
 */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check if password matches
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    res.json({ message: "Login successful", user });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Error logging in", error: error.message });
  }
});

/**
 * @route GET /users/
 * @desc Get all users
 */
router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users", error });
  }
});

/**
 * @route GET /users/:id
 * @desc Get a user by ID
 */
router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    user ? res.json(user) : res.status(404).json({ message: "User not found" });
  } catch (error) {
    res.status(500).json({ message: "Error fetching user", error });
  }
});

/**
 * @route PUT /users/:id
 * @desc Update a user
 */
router.put("/:id", upload.single("resume"), async (req, res) => {
  try {
    const { name, email, role, department } = req.body;
    const resume = req.file ? req.file.buffer.toString("base64") : null;

    // Find and update user
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, role, department, resume },
      { new: true }
    );

    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: "Error updating user", error });
  }
});

/**
 * @route DELETE /users/:id
 * @desc Delete a user
 */
router.delete("/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting user", error });
  }
});

module.exports = router;
