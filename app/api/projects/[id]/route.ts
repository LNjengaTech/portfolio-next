import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongoose";
import Project from "@/models/Project";
import { verifyToken } from "@/lib/auth";
import { corsOptions, withCors } from "@/lib/cors";

export async function OPTIONS(req: NextRequest) { return corsOptions(req); }

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  // Try by terminalCommand first (CLI compat), then by _id
  let project = await Project.findOne({ terminalCommand: id.toLowerCase() });
  if (!project) {
    try { project = await Project.findById(id); } catch { /* not a valid ObjectId */ }
  }
  if (!project) return withCors(NextResponse.json({ message: "Project not found" }, { status: 404 }), req);
  return withCors(NextResponse.json(project), req);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await verifyToken(req);
    await connectDB();
    const { id } = await params;
    const body = await req.json();
    const project = await Project.findById(id);
    if (!project) return withCors(NextResponse.json({ message: "Project not found" }, { status: 404 }), req);
    const techArray = body.technologies
      ? (Array.isArray(body.technologies) ? body.technologies : body.technologies.split(",").map((t: string) => t.trim()))
      : project.technologies;
    Object.assign(project, { ...body, technologies: techArray });
    const updated = await project.save();
    return withCors(NextResponse.json(updated), req);
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Server error";
    return withCors(NextResponse.json({ message: msg }, { status: 401 }), req);
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await verifyToken(req);
    await connectDB();
    const { id } = await params;
    const project = await Project.findById(id);
    if (!project) return withCors(NextResponse.json({ message: "Project not found" }, { status: 404 }), req);
    await Project.deleteOne({ _id: project._id });
    return withCors(NextResponse.json({ message: "Project removed" }), req);
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Server error";
    return withCors(NextResponse.json({ message: msg }, { status: 401 }), req);
  }
}