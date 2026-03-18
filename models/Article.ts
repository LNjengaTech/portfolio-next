import mongoose from "mongoose";
const articleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    content: { type: String, required: true },
    published: { type: Boolean, default: false },
    tags: [String],
  },
  { timestamps: true }
);
const Article = mongoose.models.Article || mongoose.model("Article", articleSchema);
export default Article;