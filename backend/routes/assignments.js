import express from "express";
import Assignment from "../models/Assignment.js";
import { protect } from "../middleware/authMiddleware.js";
import multer from "multer";

const router = express.Router();

// -----------------------------
// Multer configuration for file uploads
// -----------------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // Ensure 'uploads' folder exists
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// -----------------------------
// Upload a new assignment (Teacher)
// -----------------------------
router.post("/", protect, async (req, res) => {
  try {
    const { title, description, subject, classLevel } = req.body;
    if (!title || !description || !subject || !classLevel) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newAssignment = new Assignment({
      title,
      description,
      subject,
      classLevel,
      teacher: req.user._id,
      submissions: [],
    });

    await newAssignment.save();
    res.status(201).json({ message: "Assignment created", assignment: newAssignment });
  } catch (err) {
    console.error("Error creating assignment:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// -----------------------------
// Get all assignments for this teacher
// -----------------------------
router.get("/", protect, async (req, res) => {
  try {
    const subject = req.query.subject;
    const filter = { teacher: req.user._id };
    if (subject) filter.subject = subject;

    const assignments = await Assignment.find(filter).lean();
    res.json({ assignments });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// -----------------------------
// Get assignments for a student
// -----------------------------
router.get("/student", protect, async (req, res) => {
  try {
    const { subject, classLevel } = req.query;
    if (!subject || !classLevel) {
      return res.status(400).json({ message: "Subject and classLevel required" });
    }

    const assignments = await Assignment.find({ subject, classLevel })
      .populate("submissions.student", "name")
      .lean();

    const studentId = req.user._id.toString();

    const filtered = assignments.map((assignment) => {
      const submission = assignment.submissions.find(
        (s) => s.student && s.student._id.toString() === studentId
      );

      if (submission) {
        return {
          _id: assignment._id,
          title: assignment.title,
          description: assignment.description,
          subject: assignment.subject,
          classLevel: assignment.classLevel,
          status: submission.status, // pending | accepted | reassigned
          submissionId: submission._id,
          answer: submission.answer,
          file: submission.file || null,
        };
      } else {
        return {
          _id: assignment._id,
          title: assignment.title,
          description: assignment.description,
          subject: assignment.subject,
          classLevel: assignment.classLevel,
          status: "new",
        };
      }
    });

    res.json({ assignments: filtered });
  } catch (err) {
    console.error("Error fetching student tasks:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// -----------------------------
// Get submitted tasks for teacher
// -----------------------------
router.get("/submitted", protect, async (req, res) => {
  try {
    const assignments = await Assignment.find({ teacher: req.user._id })
      .populate("submissions.student", "name classLevel")
      .lean();

    const submittedTasks = [];
    assignments.forEach((assignment) => {
      assignment.submissions.forEach((submission) => {
        if (submission.status === "pending") {
          submittedTasks.push({
            assignmentId: assignment._id,
            title: assignment.title,
            description: assignment.description,
            classLevel: assignment.classLevel,
            subject: assignment.subject,
            student: submission.student,
            answer: submission.answer,
            file: submission.file || null,
            submissionId: submission._id,
          });
        }
      });
    });

    res.json({ submittedTasks });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// -----------------------------
// ✅ NEW: Get reassigned tasks for teacher
// -----------------------------
router.get("/reassigned", protect, async (req, res) => {
  try {
    const assignments = await Assignment.find({ teacher: req.user._id })
      .populate("submissions.student", "name classLevel")
      .lean();

    const reassignedTasks = [];
    assignments.forEach((assignment) => {
      assignment.submissions.forEach((submission) => {
        if (submission.status === "reassigned") {
          reassignedTasks.push({
            assignmentId: assignment._id,
            title: assignment.title,
            description: assignment.description,
            classLevel: assignment.classLevel,
            subject: assignment.subject,
            student: submission.student,
            answer: submission.answer,
            file: submission.file || null,
            submissionId: submission._id,
          });
        }
      });
    });

    res.json({ reassignedTasks });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// -----------------------------
// Accept a submission
// -----------------------------
router.post("/:assignmentId/accept/:submissionId", protect, async (req, res) => {
  try {
    const { assignmentId, submissionId } = req.params;
    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) return res.status(404).json({ message: "Assignment not found" });

    const submission = assignment.submissions.id(submissionId);
    if (!submission) return res.status(404).json({ message: "Submission not found" });

    submission.status = "accepted";
    await assignment.save();
    res.json({ message: "Submission accepted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// -----------------------------
// Reassign a submission
// -----------------------------
router.post("/:assignmentId/reassign/:submissionId", protect, async (req, res) => {
  try {
    const { assignmentId, submissionId } = req.params;
    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) return res.status(404).json({ message: "Assignment not found" });

    const submission = assignment.submissions.id(submissionId);
    if (!submission) return res.status(404).json({ message: "Submission not found" });

    submission.status = "reassigned";
    await assignment.save();
    res.json({ message: "Submission reassigned" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// -----------------------------
// Submit an assignment (Student)
// -----------------------------
router.post("/:assignmentId/submit", protect, upload.single("file"), async (req, res) => {
  try {
    const { assignmentId } = req.params;
    const { answer } = req.body;

    if (!answer && !req.file) {
      return res.status(400).json({ message: "Answer or file is required" });
    }

    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) return res.status(404).json({ message: "Assignment not found" });

    const studentId = req.user._id.toString();
    let submission = assignment.submissions.find(
      (s) => s.student.toString() === studentId
    );

    if (submission) {
      submission.answer = answer || submission.answer;
      submission.file = req.file ? req.file.path : submission.file;
      submission.status = "pending"; // reset status
      submission.submittedAt = new Date();
    } else {
      assignment.submissions.push({
        student: req.user._id,
        answer: answer || "",
        file: req.file ? req.file.path : null,
        status: "pending",
        submittedAt: new Date(),
      });
    }

    await assignment.save();
    res.status(201).json({ message: "Submission successful" });
  } catch (err) {
    console.error("Error submitting assignment:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// -----------------------------
// Delete an assignment (Teacher)
// -----------------------------
router.delete("/:assignmentId", protect, async (req, res) => {
  try {
    const { assignmentId } = req.params;

    const assignment = await Assignment.findOneAndDelete({
      _id: assignmentId,
      teacher: req.user._id,
    });

    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    res.json({ message: "Assignment deleted successfully" });
  } catch (err) {
    console.error("Error deleting assignment:", err);
    res.status(500).json({ message: "Server error" });
  }
});


export default router;
