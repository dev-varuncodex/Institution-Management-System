import mongoose from "mongoose";

const submissionSchema = mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  answer: { type: String },
  file: { type: String }, // optional file path
  status: { type: String, enum: ["pending", "accepted", "reassigned"], default: "pending" },
  submittedAt: { type: Date, default: Date.now },
});

const assignmentSchema = mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  subject: { type: String, required: true },
  classLevel: { type: String, required: true },
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  submissions: [submissionSchema],
  createdAt: { type: Date, default: Date.now },
});

const Assignment = mongoose.model("Assignment", assignmentSchema);
export default Assignment;
