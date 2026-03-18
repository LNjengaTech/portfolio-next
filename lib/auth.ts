import jwt from "jsonwebtoken";
import { NextRequest } from "next/server";
import connectDB from "./mongoose";
import User from "@/models/User";

export async function verifyToken(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    throw new Error("Not authorized, no token");
  }
  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: string };
  await connectDB();
  const user = await User.findById(decoded.id).select("-password");
  if (!user || !user.isAdmin) throw new Error("Not authorized");
  return user;
}

export function generateToken(id: string) {
  return jwt.sign({ id }, process.env.JWT_SECRET!, { expiresIn: "30d" });
}