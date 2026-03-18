import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    terminalCommand: { type: String, required: true, unique: true },
    technologies: { type: [String] },
    liveUrl: { type: String },
    repoUrl: { type: String },
    detailedDescription: { type: String },
    imageUrl: { type: String },
    images: [{ type: String }],
    featured: { type: Boolean, default: false },
    category: {
      type: String,
      enum: ["Web", "Mobile", "Desktop", "API", "Other"],
      default: "Web",
    },
    completionDate: { type: Date },
    demoVideo: { type: String },
    githubStars: { type: Number, default: 0 },
    challenges: { type: String },
    learnings: { type: String },
  },
  { timestamps: true }
);

const Project = mongoose.models.Project || mongoose.model("Project", projectSchema);
export default Project;