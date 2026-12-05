import { createHmac, timingSafeEqual } from "node:crypto";

const SESSION_COOKIE = "ws-admin-session";
const SESSION_DURATION = 8 * 60 * 60;

function getSessionSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("ADMIN_SESSION_SECRET must contain at least 32 characters");
  }
  return secret;
}

function sign(expiry) {
  return createHmac("sha256", getSessionSecret()).update(expiry).digest("hex");
}

function safeEqual(left, right) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function verifyAdminCredentials(username, password) {
  const expectedUsername = process.env.ADMIN_USERNAME;
  const expectedPassword = process.env.ADMIN_PASSWORD;
  if (!expectedUsername || !expectedPassword) {
    throw new Error("ADMIN_USERNAME and ADMIN_PASSWORD must be configured");
  }

  return Boolean(
    safeEqual(username, expectedUsername) &&
      safeEqual(password, expectedPassword),
  );
}

export function createAdminSession() {
  const expiry = String(Math.floor(Date.now() / 1000) + SESSION_DURATION);
  return {
    cookieValue: `${expiry}.${sign(expiry)}`,
    maxAge: SESSION_DURATION,
  };
}

export function isAdminSession(request) {
  const value = request.cookies.get(SESSION_COOKIE)?.value;
  if (!value) return false;

  const [expiry, signature, extra] = value.split(".");
  if (!expiry || !signature || extra || !/^\d+$/.test(expiry)) return false;
  if (Number(expiry) <= Math.floor(Date.now() / 1000)) return false;

  try {
    return safeEqual(signature, sign(expiry));
  } catch {
    return false;
  }
}

export { SESSION_COOKIE };
