import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "no-preference" });

test("the strings can be paused and stop automatically out of view", async ({
  page,
}) => {
  await page.goto("/");
  const pause = page.getByRole("checkbox", {
    name: "Pause animated guitar strings",
  });
  const string = page.locator("#hero [data-loop] path").first();
  await expect(string).not.toHaveCSS("animation-name", "none");
  await pause.check();
  await expect(string).toHaveCSS("animation-play-state", "paused");
  await pause.press("Space");
  await expect(string).toHaveCSS("animation-play-state", "running");

  await page.locator("#about").scrollIntoViewIfNeeded();
  await expect(string).toHaveCSS("animation-play-state", "paused");
  await page.locator("#hero").scrollIntoViewIfNeeded();
  await expect(string).toHaveCSS("animation-play-state", "running");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(pause).toBeHidden();
  await expect(string).toHaveCSS("animation-name", "none");
  await expect(page.locator("#contact [data-reveal]:has(form)")).toHaveCSS(
    "opacity",
    "1",
  );
});

test("project cards reveal once and stay visible on a return visit", async ({
  page,
}) => {
  await page.goto("/");
  const card = page.locator("#projects article").first();
  await expect(card).toHaveCSS("opacity", "0");
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveCSS("opacity", "1");
  await page.locator("#hero").scrollIntoViewIfNeeded();
  await expect(card).toHaveCSS("opacity", "1");
});
