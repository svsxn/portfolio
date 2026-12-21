import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { contactConfig, deliverContact } from "../src/lib/contact/delivery.ts";

function inquiry(overrides = {}) {
  const fields = {
    name: "Ada Lovelace",
    email: "ada+portfolio@example.org",
    message: "Can we discuss a new project?",
    website: "",
    ...overrides,
  };
  const form = new FormData();
  for (const [key, value] of Object.entries(fields)) form.set(key, value);
  return form;
}

beforeEach((t) => {
  process.env.RESEND_API_KEY = "test-key";
  process.env.CONTACT_FROM_EMAIL = "sender@example.com";
  process.env.CONTACT_TO_EMAIL = "owner@example.com";
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({ id: "mock-id" }),
  );
});

test("incomplete or invalid configuration disables delivery", async () => {
  assert.ok(contactConfig());
  process.env.CONTACT_TO_EMAIL = "one@example.com,two@example.com";
  assert.equal(contactConfig(), undefined);
  delete process.env.RESEND_API_KEY;
  assert.equal((await deliverContact(inquiry(), "config")).status, "error");
  assert.equal(fetch.mock.callCount(), 0);
});

test("rejects malformed, oversized and automated submissions before delivery", async () => {
  for (const fields of [
    { name: " " },
    { name: "A".repeat(101) },
    { name: "Jane\nSmith" },
    { email: "foo@localhost" },
    { email: "a..b@example.org" },
    { email: "a@example.org\r\nBcc: spam@example.org" },
    { email: new Blob(["abc"]) },
    { message: "  too short  " },
    { message: "a".repeat(5001) },
    { website: "https://example.com" },
  ]) {
    assert.equal(
      (await deliverContact(inquiry(fields), "bad")).status,
      "error",
    );
  }
  assert.equal(fetch.mock.callCount(), 0);
});

test("uses a fixed envelope, plain text, visitor reply address and stable retry key", async () => {
  const form = inquiry({
    to: "other@example.org",
    message: "<b>Plain text</b>",
  });
  assert.deepEqual(await deliverContact(form, "valid"), { status: "sent" });
  await deliverContact(form, "valid");
  const [first, retry] = fetch.mock.calls;
  const [url, options] = first.arguments;
  assert.equal(url, "https://api.resend.com/emails");
  assert.equal(options.method, "POST");
  assert.equal(options.headers.Authorization, "Bearer test-key");
  assert.ok(options.headers["Idempotency-Key"]);
  assert.equal(
    options.headers["Idempotency-Key"],
    retry.arguments[1].headers["Idempotency-Key"],
  );
  assert.deepEqual(JSON.parse(options.body), {
    from: "sender@example.com",
    to: ["owner@example.com"],
    reply_to: "ada+portfolio@example.org",
    subject: "New portfolio inquiry",
    text: "Name: Ada Lovelace\nEmail: ada+portfolio@example.org\n\n<b>Plain text</b>",
  });
});

test("provider failures retain the draft without exposing provider details", async () => {
  for (const reply of [
    async () => Response.json({ error: "private" }, { status: 403 }),
    async () => Response.json({}),
    async () => {
      throw new Error("private");
    },
  ]) {
    fetch.mock.mockImplementation(reply);
    const result = await deliverContact(inquiry(), "errors");
    assert.equal(result.status, "error");
    assert.equal(result.values.message, inquiry().get("message"));
    assert.doesNotMatch(result.error, /private|test-key/);
  }
});

test("limits bursts per client and resets the window", async (t) => {
  t.mock.method(Date, "now", () => Date.parse("2099-01-01T00:00:00Z"));
  for (let i = 0; i < 3; i++) await deliverContact(inquiry(), "burst");
  assert.equal((await deliverContact(inquiry(), "burst")).status, "error");
  assert.equal((await deliverContact(inquiry(), "other")).status, "sent");
  Date.now.mock.mockImplementation(() => Date.parse("2099-01-01T00:01:00Z"));
  assert.equal((await deliverContact(inquiry(), "burst")).status, "sent");
  assert.equal(fetch.mock.callCount(), 5);
});
