import mongoose from "mongoose";

const CategoryScoreSchema = new mongoose.Schema({
  name: { type: String, required: true },
  score: { type: Number, required: true },
  comment: { type: String, required: true },
});

const FeedbackSchema = new mongoose.Schema({
  interviewId: { type: String, required: true },
  userId: { type: String, required: true },
  totalScore: { type: Number, required: true },
  categoryScores: [CategoryScoreSchema],
  strengths: [{ type: String }],
  areasForImprovement: [{ type: String }],
  finalAssessment: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Feedback || mongoose.model("Feedback", FeedbackSchema); 