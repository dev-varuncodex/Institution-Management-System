const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema({
  assignment: { type: mongoose.Schema.Types.ObjectId, ref: "Assignment" },
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  subject: { type: String },
  answer: { type: String },
  status: { type: String, default: "Pending" }, // Pending / Accepted / Reassigned
});

module.exports = mongoose.model("Submission", submissionSchema);
