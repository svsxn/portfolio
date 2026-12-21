import { createHash } from "node:crypto";

type Fields = { name: string; email: string; message: string };

export type ContactState =
  | { status: "idle" | "sent" }
  | {
      status: "error";
      values: Fields;
      error: string;
      field?: keyof Fields;
    };

function validEmail(value: string) {
  const [local, domain, extra] = value.split("@");
  return (
    value.length <= 254 &&
    extra === undefined &&
    local.length <= 64 &&
    /^[a-z0-9!#$%&'*+/=?^_`{|}~.-]+$/i.test(local) &&
    !local.startsWith(".") &&
    !local.endsWith(".") &&
    !local.includes("..") &&
    domain?.includes(".") &&
    domain
      .split(".")
      .every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label))
  );
}

export function contactConfig() {
  const key = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  if (key && from && to && validEmail(from) && validEmail(to)) {
    return { key, from, to };
  }
}

// A bounded, per-instance burst limit. Use the hosting firewall for global limits.
const attempts = new Map<string, number>();
let resetAt = 0;

function limited(client: string) {
  const now = Date.now();
  if (now >= resetAt) {
    attempts.clear();
    resetAt = now + 60_000;
  }
  const count = attempts.get(client) ?? 0;
  if (count >= 3 || (!count && attempts.size >= 1000)) return true;
  attempts.set(client, count + 1);
  return false;
}

export async function deliverContact(
  form: FormData,
  client: string,
): Promise<ContactState> {
  function read(field: keyof Fields, limit: number) {
    const value = form.get(field);
    return typeof value === "string" && value.length <= limit
      ? value.trim()
      : "";
  }

  const name = read("name", 100);
  const email = read("email", 254);
  // Browsers can serialize textarea line breaks as CRLF.
  const message = read("message", 10000).replaceAll("\r\n", "\n");
  const values = { name, email, message };
  const fail = (error: string, field?: keyof Fields): ContactState => ({
    status: "error",
    error,
    field,
    values,
  });

  if (form.get("website")) return fail("Leave the website field empty.");
  if (!name || /[\r\n\0]/.test(name)) return fail("Enter your name.", "name");
  if (!validEmail(email)) return fail("Enter a valid email address.", "email");
  if (message.length < 10 || message.length > 5000 || message.includes("\0")) {
    return fail("Enter a message between 10 and 5,000 characters.", "message");
  }

  const config = contactConfig();
  const unavailable =
    "I couldn’t confirm delivery. Please try again or use the contact links.";
  if (!config) return fail(unavailable);
  if (limited(client))
    return fail("Too many attempts. Please wait a minute and try again.");

  const body = JSON.stringify({
    from: config.from,
    to: [config.to],
    reply_to: email,
    subject: "New portfolio inquiry",
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
  });
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.key}`,
        "Content-Type": "application/json",
        "Idempotency-Key": createHash("sha256").update(body).digest("hex"),
      },
      body,
      signal: AbortSignal.timeout(8000),
      redirect: "error",
    });
    if (response.ok && (await response.json()).id) return { status: "sent" };
  } catch {
    // Keep provider diagnostics and message contents out of the response and logs.
  }
  return fail(unavailable);
}
