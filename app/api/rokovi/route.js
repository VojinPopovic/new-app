import { NextResponse } from "next/server";
import { getRokoviCollection } from "@/lib/mongodb";

export async function GET() {
  const col = await getRokoviCollection();
  const posts = await col.find({}).sort({ createdAt: -1 }).limit(20).toArray();
  return NextResponse.json(posts);
}

export async function POST(req) {
  const body = await req.json();
  const col = await getRokoviCollection();
  const doc = {
    text: body.text || "",
    images: body.images || [],
    createdAt: new Date(),
  };
  const result = await col.insertOne(doc);
  return NextResponse.json({ _id: result.insertedId, ...doc });
}
