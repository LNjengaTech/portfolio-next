import mongoose from "mongoose";
const experienceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    company: { type: String },
    period: { type: String, required: true },
    description: { type: String },
    achievements: [String],
  },
  { timestamps: true }
);
const Experience = mongoose.models.Experience || mongoose.model("Experience", experienceSchema);
export default Experience;