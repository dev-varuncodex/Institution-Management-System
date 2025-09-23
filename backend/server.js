import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import bcrypt from "bcryptjs";

import authRoutes from "./routes/auth.js";
import mailRoutes from "./routes/mail.js";
import assignmentsRoutes from "./routes/assignments.js";
import User from "./models/User.js";

import noticeRoutes from "./routes/noticeRoutes.js";

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Default Route
app.get("/", (req, res) => {
  res.send("Eagle Academy API is running...");
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/mail", mailRoutes);
app.use("/api/assignments", assignmentsRoutes);

// Default admin creator
async function createDefaultAdmin() {
  try {
    const existingAdmin = await User.findOne({ phone: "9567399514" });
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash("admin@123", 10);
      const admin = new User({
        name: "Default Admin",
        phone: "9567399514",
        email: "admin@academy.com",
        password: hashedPassword,
        role: "admin",
      });
      await admin.save();
      console.log("✅ Default admin created (phone: 9567399514, password: admin@123)");
    }
  } catch (error) {
    console.error("❌ Error creating default admin:", error);
  }
}

// Connect DB and start server
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(async () => {
    console.log("✅ MongoDB Connected Successfully");
    await createDefaultAdmin();
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));


app.use("/api/notices", noticeRoutes);

