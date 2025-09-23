import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import nodemailer from "nodemailer";
import crypto from "crypto";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ Register
router.post("/register", async (req, res) => {
  try {
    const { name, phone, email, password, role, subject, classLevel } = req.body;

    const existingUser = await User.findOne({ phone });
    if (existingUser)
      return res.status(400).json({ error: "Phone already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      phone,
      email,
      password: hashedPassword,
      role,
      subject: role === "teacher" || role === "student" ? subject : undefined,
      classLevel: role === "student" ? classLevel : undefined,
    });

    await user.save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    console.error("Register Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Login
router.post("/login", async (req, res) => {
  try {
    const { phone, password } = req.body;
    const user = await User.findOne({ phone });
    if (!user) return res.status(400).json({ error: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        phone: user.phone,
        email: user.email,
        role: user.role,
        subject: user.subject,
        classLevel: user.classLevel,
      },
    });
  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Get current logged-in user
router.get("/me", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ user });
  } catch (err) {
    console.error("Get Current User Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Forgot Password
router.post("/forgot-password", async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const token = crypto.randomBytes(32).toString("hex");
    user.resetPasswordToken = token;
    user.resetPasswordExpire = Date.now() + 3600000; // 1 hour
    await user.save({ validateBeforeSave: false });

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.APP_EMAIL, pass: process.env.APP_PASSWORD },
    });

    // ✅ Correct reset link
    const resetLink = `http://localhost:5173/reset-password/${token}`;

    await transporter.sendMail({
      from: process.env.APP_EMAIL,
      to: user.email,
      subject: "Password Reset - Eagle Academy",
      html: `<p>You requested a password reset.</p>
             <p>Click <a href="${resetLink}">here</a> to reset your password.</p>
             <p>This link will expire in 1 hour.</p>`,
    });

    res.json({ message: "Reset link sent to your email" });
  } catch (error) {
    console.error("Forgot Password Error:", error);
    res
      .status(500)
      .json({ message: "Error sending reset link", error: error.message });
  }
});

// ✅ Reset Password
// ✅ Reset Password with Debugging
router.post("/reset-password/:token", async (req, res) => {
  const { token } = req.params;
  const { newPassword } = req.body;

  try {
    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpire: { $gt: Date.now() },
    });

    if (!user) {
      console.log("❌ No user found OR token expired");
      return res.status(400).json({ message: "Invalid or expired token" });
    }

    console.log("✅ User found:", user.email);

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;

    // Clear reset token and expiry
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save();
    console.log("✅ Password reset successfully for:", user.email);

    res.json({ message: "Password reset successfully" });
  } catch (error) {
    console.error("🔥 Reset Password Error:", error.message);
    res.status(500).json({ message: "Error resetting password" });
  }
});


// ✅ Get students by subject and optional classLevel
router.get("/students-by-subject", protect, async (req, res) => {
  try {
    const { subject, classLevel } = req.query;
    if (!subject) return res.status(400).json({ message: "Subject required" });

    const filter = { role: "student", subject };
    if (classLevel) filter.classLevel = classLevel;

    const students = await User.find(filter).select(
      "name phone email classLevel subject"
    );

    res.json({ students });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Get all users (Admin only)
router.get("/users", protect, async (req, res) => {
  try {
    if (req.user.role !== "admin")
      return res.status(403).json({ message: "Not authorized" });
    const users = await User.find().select("-password");
    res.json({ users });
  } catch (err) {
    console.error("Fetch Users Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Get counts of teachers, students, admins (Admin only)
router.get("/counts", protect, async (req, res) => {
  try {
    if (req.user.role !== "admin")
      return res.status(403).json({ message: "Not authorized" });

    const teachersCount = await User.countDocuments({ role: "teacher" });
    const studentsCount = await User.countDocuments({ role: "student" });
    const adminsCount = await User.countDocuments({ role: "admin" });

    res.json({ teachersCount, studentsCount, adminsCount });
  } catch (err) {
    console.error("Counts Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Update user by ID (Admin only)
router.put("/users/:id", protect, async (req, res) => {
  try {
    if (req.user.role !== "admin")
      return res.status(403).json({ message: "Not authorized" });

    const { id } = req.params;
    const { name, phone, role, classLevel, subject } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { name, phone, role, classLevel, subject },
      { new: true }
    ).select("-password");

    if (!updatedUser)
      return res.status(404).json({ message: "User not found" });

    res.json({ message: "User updated successfully", user: updatedUser });
  } catch (err) {
    console.error("Update User Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
