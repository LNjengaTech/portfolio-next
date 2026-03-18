import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongoose";
import User from "@/models/User";
import { generateToken } from "@/lib/auth";
import { corsOptions, withCors } from "@/lib/cors";

export async function OPTIONS(req: NextRequest) { return corsOptions(req); }

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { email, password } = await req.json();
    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))) {
      return withCors(NextResponse.json({
        _id: user._id, name: user.name, email: user.email,
        isAdmin: user.isAdmin, token: generateToken(user._id.toString()),
      }), req);
    }
    return withCors(NextResponse.json({ message: "Invalid email or password" }, { status: 401 }), req);
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Server error";
    return withCors(NextResponse.json({ message: msg }, { status: 500 }), req);
  }
}