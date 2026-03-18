import mongoose from "mongoose";
const commandSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    output: { type: String, required: true },
    description: { type: String, required: true },
    isCoreCommand: { type: Boolean, default: false },
    showInHeader: { type: Boolean, default: true },
  },
  { timestamps: true }
);
const Command = mongoose.models.Command || mongoose.model("Command", commandSchema);
export default Command;