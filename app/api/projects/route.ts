import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongoose";
import Project from "@/models/Project";
import { verifyToken } from "@/lib/auth";
import { corsOptions, withCors } from "@/lib/cors";

export async function OPTIONS(req: NextRequest) { return corsOptions(req); }

export async function GET(req: NextRequest) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  const featured = searchParams.get("featured");
  const category = searchParams.get("category");
  const limit = searchParams.get("limit");

  const query: Record<string, unknown> = {};
  if (featured === "true") query.featured = true;
  if (category) query.category = category;

  let q = Project.find(query).sort({ createdAt: -1 });
  if (limit) q = q.limit(parseInt(limit));
  const projects = await q;
  return withCors(NextResponse.json(projects), req);
}

export async function POST(req: NextRequest) {
  try {
    await verifyToken(req);
    await connectDB();
    const body = await req.json();
    const { title, description, terminalCommand, technologies, ...rest } = body;
    const techArray = Array.isArray(technologies)
      ? technologies
      : (technologies || "").split(",").map((t: string) => t.trim()).filter(Boolean);
    const exists = await Project.findOne({ terminalCommand });
    if (exists) return withCors(NextResponse.json({ message: `Command '${terminalCommand}' already in use.` }, { status: 400 }), req);
    const project = await Project.create({ title, description, terminalCommand: terminalCommand.toLowerCase(), technologies: techArray, ...rest });
    return withCors(NextResponse.json(project, { status: 201 }), req);
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Server error";
    return withCors(NextResponse.json({ message: msg }, { status: 401 }), req);
  }
}