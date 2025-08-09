import mongoose from "mongoose";

const InterviewSchema = new mongoose.Schema({
  role: { type: String, required: true },
  level: { type: String, required: true },
  questions: [{ type: String }],
  techstack: [{ type: String }],
  userId: { type: String, required: true },
  type: { type: String, required: true },
  finalized: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Interview || mongoose.model("Interview", InterviewSchema); 