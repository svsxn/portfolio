import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "no-preference" });

test("the strings can be paused and stop automatically out of view", async ({
  page,
}) => {
  await page.goto("/");
  const pause = page.getByRole("checkbox", {
    name: "Pause animated guitar strings",
  });
  const strings = page.locator("#hero [data-loop]");
  const running = /^running(, running)*$/;
  await expect(strings.locator("path")).toHaveCount(6);
  await expect(strings.locator("path").first()).toHaveCSS(
    "animation-name",
    "none",
  );
  await expect(strings).not.toHaveCSS("animation-name", "none");
  await pause.check();
  await expect(strings).toHaveCSS("animation-play-state", "paused");
  await pause.press("Space");
  await expect(strings).toHaveCSS("animation-play-state", running);

  await page.locator("#about").scrollIntoViewIfNeeded();
  await expect(strings).toHaveCSS("animation-play-state", "paused");
  await page.locator("#hero").scrollIntoViewIfNeeded();
  await expect(strings).toHaveCSS("animation-play-state", running);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(pause).toBeHidden();
  await expect(strings).toHaveCSS("animation-name", "none");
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
