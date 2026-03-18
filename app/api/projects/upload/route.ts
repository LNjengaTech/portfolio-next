import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";
import cloudinary from "@/lib/cloudinary";
import { corsOptions, withCors } from "@/lib/cors";

export const config = { api: { bodyParser: false } };

export async function OPTIONS(req: NextRequest) { return corsOptions(req); }

export async function POST(req: NextRequest) {
  try {
    await verifyToken(req);
    const formData = await req.formData();
    const file = formData.get("image") as File | null;
    if (!file) return withCors(NextResponse.json({ message: "No file uploaded" }, { status: 400 }), req);
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const result = await new Promise<{ secure_url: string }>((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        { folder: "portfolio/projects", allowed_formats: ["jpg", "jpeg", "png", "webp"], transformation: [{ width: 1000, height: 1000, crop: "limit" }] },
        (error, result) => { if (error || !result) return reject(error); resolve(result as { secure_url: string }); }
      ).end(buffer);
    });
    return withCors(NextResponse.json({ message: "Image uploaded successfully", imageUrl: result.secure_url }), req);
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Server error";
    return withCors(NextResponse.json({ message: msg }, { status: 401 }), req);
  }
}