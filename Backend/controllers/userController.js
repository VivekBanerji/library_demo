const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { userModel } = require("../models/userModel");

// POST /api/v1/user/create
const userCreate = async (req, res) => {
  try {
    const { name, email, mobile, password, confirm_password, isAdmin, adminCode } = req.body;

    if (!name || !email || !mobile || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (confirm_password && password !== confirm_password) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    // Check Admin Passcode if Admin checkbox was ticked
    let role = "student";
    if (isAdmin) {
      if (adminCode !== process.env.ADMIN_PASSCODE) {
        return res.status(403).json({ message: "Wrong Admin passcode!" });
      }
      role = "admin";
    }

    const existing = await userModel.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await userModel.create({
      name,
      email,
      mobile,
      password: hash,
      role,
    });

    res.status(201).json({
      message: `${role === "admin" ? "Admin" : "Student"} account created successfully`,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// POST /api/v1/user/login
const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, { httpOnly: true });
    res.json({
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/v1/user/profile
const userProfile = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// GET /api/v1/user/students (Admin only)
const getAllStudents = async (req, res) => {
  try {
    const students = await userModel.find({ role: "student" }).select("-password");
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { userCreate, userLogin, userProfile, getAllStudents };