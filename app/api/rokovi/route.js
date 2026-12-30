import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getRokoviCollection } from "@/lib/mongodb";
export async function DELETE(req) {
  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email");
  const id = searchParams.get("id");
  const col = await getRokoviCollection();
  const post = await col.findOne({ _id: new ObjectId(id) });
  if (!post || post.author?.email !== email) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  await col.deleteOne({ _id: new ObjectId(id) });
  return NextResponse.json({ ok: true });
}
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email");
  const col = await getRokoviCollection();
  const query = email ? { "author.email": email } : {};
  const posts = await col.find(query).sort({ createdAt: -1 }).limit(50).toArray();
  return NextResponse.json(posts);
}

export async function POST(req) {
  const body = await req.json();
  const col = await getRokoviCollection();
  const doc = {
    text: body.text || "",
    images: body.images || [],
    author: body.author || null,
    createdAt: new Date(),
  };
  const result = await col.insertOne(doc);
  return NextResponse.json({ _id: result.insertedId, ...doc });
}
