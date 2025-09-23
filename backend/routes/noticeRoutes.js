import express from "express";
import Notice from "../models/Notice.js";
import { protect, } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all notices
router.get("/", protect, async (req, res) => {
  try {
    const notices = await Notice.find().populate("createdBy", "name");
    res.json({ notices });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add new notice
router.post("/", protect, async (req, res) => {
  try {
    const notice = new Notice({
      title: req.body.title,
      createdBy: req.user.id,
    });
    await notice.save();
    const populated = await notice.populate("createdBy", "name");
    res.status(201).json({ notice: populated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update notice
router.put("/:id", protect, async (req, res) => {
  try {
    const notice = await Notice.findById(req.params.id);
    if (!notice) return res.status(404).json({ message: "Notice not found" });

    notice.title = req.body.title || notice.title;
    await notice.save();

    const populated = await notice.populate("createdBy", "name");
    res.json({ notice: populated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete notice
router.delete("/:id", protect, async (req, res) => {
  try {
    const notice = await Notice.findById(req.params.id);
    if (!notice) return res.status(404).json({ message: "Notice not found" });

    await notice.remove();
    res.json({ message: "Notice deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
