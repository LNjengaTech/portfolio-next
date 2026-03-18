import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongoose";
import Skill from "@/models/Skill";
import { verifyToken } from "@/lib/auth";
import { corsOptions, withCors } from "@/lib/cors";

export async function OPTIONS(req: NextRequest) { return corsOptions(req); }

export async function GET(req: NextRequest) {
  await connectDB();
  const skills = await Skill.find({}).sort({ category: 1 });
  return withCors(NextResponse.json(skills), req);
}

export async function POST(req: NextRequest) {
  try {
    await verifyToken(req);
    await connectDB();
    const body = await req.json();
    const skill = await Skill.create(body);
    return withCors(NextResponse.json(skill, { status: 201 }), req);
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Server error";
    return withCors(NextResponse.json({ message: msg }, { status: 401 }), req);
  }
}