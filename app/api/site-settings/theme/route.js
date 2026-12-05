import { NextResponse } from "next/server";
import getMongoClient from "@/lib/mongodb";
import { isAdminSession } from "@/lib/admin-session";
import { DEFAULT_THEME, isTheme } from "@/lib/themes";

export const dynamic = "force-dynamic";

async function getSettings() {
  const client = await getMongoClient();
  return client.db("webscape").collection("site_settings");
}

export async function GET() {
  try {
    const settings = await getSettings();
    const saved = await settings.findOne({ _id: "site-theme" });
    const theme = isTheme(saved?.theme) ? saved.theme : DEFAULT_THEME;
    return NextResponse.json({ theme }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Unable to load the shared site theme:", error);
    return NextResponse.json(
      { error: "Unable to load the shared theme. Check the MongoDB server configuration." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}

export async function PUT(request) {
  if (!isAdminSession(request)) {
    return NextResponse.json({ error: "Sign in to update the site theme." }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!isTheme(body?.theme)) {
    return NextResponse.json({ error: "Choose a valid theme." }, { status: 400 });
  }

  try {
    const settings = await getSettings();
    await settings.updateOne(
      { _id: "site-theme" },
      { $set: { theme: body.theme, updatedAt: new Date() } },
      { upsert: true },
    );
    return NextResponse.json({ theme: body.theme });
  } catch (error) {
    console.error("Unable to save the shared site theme:", error);
    return NextResponse.json(
      { error: "Unable to save the theme. Check the MongoDB server configuration." },
      { status: 503 },
    );
  }
}
