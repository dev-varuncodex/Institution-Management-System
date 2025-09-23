import express from "express";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

router.post("/send", async (req, res) => {
  const { userName, userEmail, course, userPhone, message } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.APP_EMAIL,
        pass: process.env.APP_PASSWORD,
      },
    });

    const mailOptions = {
      from: process.env.APP_EMAIL,
      to: process.env.APP_EMAIL,
      replyTo: userEmail,
      subject: `New query from ${userName}`,
      text: `You have received a new query from Eagle Academy contact form:
      
      Name: ${userName}
      Email: ${userEmail}
      Phone: ${userPhone}
      Interested Course: ${course}
      Message: ${message}`,
    };

    await transporter.sendMail(mailOptions);
    res.json({ message: "Query sent successfully" });
  } catch (error) {
    console.error("Email error: ", error);
    res.status(500).json({
      message: "Failed to send query",
      error: error.message,
    });
  }
});

export default router;
