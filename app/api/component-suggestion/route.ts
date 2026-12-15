import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const form = await request.formData();
  const idea = String(form.get("idea") ?? "").trim();
  const name = String(form.get("name") ?? "").trim();
  if (idea.length < 10 || idea.length > 2000 || !name) {
    return NextResponse.json({ error: "invalid", message: "Add a handle and describe your idea in 10–2000 characters." }, { status: 400 });
  }
  return NextResponse.json({ ok: true, demo: true });
}
