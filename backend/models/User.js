import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    phone: {
      type: String,
      required: true,
      unique: true,
      match: /^[0-9]{10}$/,
    },

    email: {
      type : String,
      required : true,
      unique : true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address'],
    },

    password: { type: String, required: true },

    role: {
      type: String,
      enum: ["student", "teacher", "admin"],
      default: "admin",
    },

    subject: {
      type: String,
      required: function () {
        return this.role === "teacher" || this.role === "student"; 
      },
    },

    classLevel: {
      type: String,
      required: function () {
        return this.role === "student"; // ✅ required only if role is student
      },
    },

    resetPasswordToken: { type: String },
    resetPasswordExpire: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
