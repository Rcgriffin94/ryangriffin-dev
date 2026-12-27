import "server-only";
import {
  createHash,
  createHmac,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "family-pass";
const THIRTY_DAYS = 60 * 60 * 24 * 30;
const MIN_LENGTH = 12;

/** Ignores capitals and extra spaces, and treats "maple canoe" like "maple-canoe". */
function tidy(passcode: string) {
  return passcode.trim().toLowerCase().split(/[\s-]+/).join("-");
}

/** The passcode from the settings, or null when it is missing or too short. */
function familyPasscode() {
  const passcode = tidy(process.env.FAMILY_PASSCODE ?? "");
  if (passcode.length >= MIN_LENGTH) return passcode;
  console.error(
    `FAMILY_PASSCODE must be set to at least ${MIN_LENGTH} characters. Locked tools stay locked until it is.`,
  );
  return null;
}

let cachedKey: { passcode: string; key: Buffer } | undefined;

/** Made from the passcode, so changing the passcode signs everyone out. */
function signingKey(passcode: string) {
  if (cachedKey?.passcode !== passcode) {
    cachedKey = {
      passcode,
      key: scryptSync(passcode, "trailhead-family-pass-v1", 32),
    };
  }
  return cachedKey.key;
}

function same(a: string, b: string) {
  const hash = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(hash(a), hash(b));
}

function sign(expires: string, passcode: string) {
  return createHmac("sha256", signingKey(passcode))
    .update(expires)
    .digest("base64url");
}

/** Checks a guess. When it is right, remembers this device for 30 days. */
export async function tryPasscode(
  guess: string,
): Promise<"right" | "wrong" | "not-set-up"> {
  const passcode = familyPasscode();
  if (!passcode) return "not-set-up";
  if (!same(tidy(guess), passcode)) return "wrong";

  const expires = String(Date.now() + THIRTY_DAYS * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires, passcode)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: THIRTY_DAYS,
    path: "/",
  });
  return "right";
}

/** Has this device entered the current passcode in the last 30 days? */
export async function isUnlocked() {
  const [expires, signature, ...extra] =
    (await cookies()).get(COOKIE)?.value.split(".") ?? [];
  if (!expires || !signature || extra.length > 0) return false;

  const passcode = familyPasscode();
  return (
    passcode !== null &&
    same(signature, sign(expires, passcode)) &&
    Number(expires) > Date.now()
  );
}

/**
 * Call this first in every server action and route handler of a locked tool.
 * They can be reached without opening the tool's page, so the page's own
 * passcode check does not protect them.
 */
export async function requirePasscode() {
  if (!(await isUnlocked())) throw new Error("The family passcode is needed.");
}
