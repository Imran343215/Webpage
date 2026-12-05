import { NextResponse } from "next/server";
import {
  createAdminSession,
  isAdminSession,
  SESSION_COOKIE,
  verifyAdminCredentials,
} from "@/lib/admin-session";

export const dynamic = "force-dynamic";

export async function GET(request) {
  return NextResponse.json(
    { authenticated: isAdminSession(request) },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request) {
  let credentials;
  try {
    credentials = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (
    !credentials ||
    typeof credentials !== "object" ||
    typeof credentials.username !== "string" ||
    typeof credentials.password !== "string"
  ) {
    return NextResponse.json({ error: "Enter a username and password." }, { status: 400 });
  }

  try {
    if (!verifyAdminCredentials(credentials.username, credentials.password)) {
      return NextResponse.json({ error: "Incorrect username or password." }, { status: 401 });
    }

    const session = createAdminSession();
    const response = NextResponse.json({ authenticated: true });
    response.cookies.set(SESSION_COOKIE, session.cookieValue, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/api",
      maxAge: session.maxAge,
    });
    return response;
  } catch (error) {
    console.error("Admin sign-in is not configured:", error);
    return NextResponse.json(
      { error: "Admin sign-in is not configured on the server." },
      { status: 503 },
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/api",
    maxAge: 0,
  });
  return response;
}
