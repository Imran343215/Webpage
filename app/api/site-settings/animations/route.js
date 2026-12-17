import { NextResponse } from "next/server";
import { isAdminSession } from "@/lib/admin-session";
import getMongoClient from "@/lib/mongodb";
import { getSharedAnimations } from "@/lib/site-settings";
import { normalizeAnim } from "@/lib/animations";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const anim = await getSharedAnimations();
    return NextResponse.json(anim, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Unable to load the shared animations:", error);
    return NextResponse.json(
      { error: "Unable to load animation settings. Check the MongoDB server configuration." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}

export async function PUT(request) {
  if (!isAdminSession(request)) {
    return NextResponse.json({ error: "Sign in to update animations." }, { status: 401 });
  }
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
  const anim = normalizeAnim(body);
  try {
    const client = await getMongoClient();
    const settings = client.db("webscape").collection("site_settings");
    await settings.updateOne(
      { _id: "site-animations" },
      { $set: { hero: anim.hero, effects: anim.effects, updatedAt: new Date() } },
      { upsert: true },
    );
    return NextResponse.json(anim);
  } catch (error) {
    console.error("Unable to save the shared animations:", error);
    return NextResponse.json(
      { error: "Unable to save animations. Check the MongoDB server configuration." },
      { status: 503 },
    );
  }
}
