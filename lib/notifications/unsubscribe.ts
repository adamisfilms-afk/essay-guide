import "server-only";
import { SignJWT, jwtVerify } from "jose";

export type UnsubscribeKind = "announcements" | "replies";

function getSecret() {
  const secret = process.env.UNSUBSCRIBE_SECRET;
  if (!secret) throw new Error("UNSUBSCRIBE_SECRET is not set");
  return new TextEncoder().encode(secret);
}

export async function createUnsubscribeToken(userId: string, kind: UnsubscribeKind) {
  return new SignJWT({ sub: userId, kind })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("90d")
    .sign(getSecret());
}

export async function verifyUnsubscribeToken(
  token: string
): Promise<{ userId: string; kind: UnsubscribeKind } | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    if (typeof payload.sub !== "string" || typeof payload.kind !== "string") return null;
    if (payload.kind !== "announcements" && payload.kind !== "replies") return null;
    return { userId: payload.sub, kind: payload.kind };
  } catch {
    return null;
  }
}
