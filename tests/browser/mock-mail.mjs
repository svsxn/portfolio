// Loaded only by the Playwright server. Browser routes cannot intercept server actions.
const originalFetch = globalThis.fetch;

globalThis.fetch = async (input, options) => {
  const url = new URL(input instanceof Request ? input.url : input);
  if (url.hostname !== "api.resend.com") return originalFetch(input, options);

  const { reply_to } = JSON.parse(options.body);
  if (reply_to === "reject@example.com") {
    return Response.json({ message: "Rejected" }, { status: 403 });
  }
  return Response.json({ id: "test-delivery" });
};
