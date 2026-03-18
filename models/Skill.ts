import mongoose from "mongoose";
const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    level: { type: Number, required: true, min: 0, max: 100 },
    icon: { type: String },
    category: { type: String, required: true },
  },
  { timestamps: true }
);
const Skill = mongoose.models.Skill || mongoose.model("Skill", skillSchema);
export default Skill;