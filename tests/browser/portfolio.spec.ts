import { expect, test } from "@playwright/test";
import { checkAccessibility } from "./accessibility";
import { projects } from "../../src/data/projects";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("desktop accessibility", async ({ page }) => {
  await checkAccessibility(page, "Homepage");
});

test("desktop links select each section and the footer returns to the top", async ({
  page,
}) => {
  const header = page.getByRole("banner");
  for (const id of ["projects", "about", "toolkit", "contact"]) {
    const link = header.locator(`a[href="#${id}"]:visible`);
    await link.click();
    await expect(page).toHaveURL(`/#${id}`);
    await expect(link).toHaveAttribute("aria-current", "location");
    await expect(page.locator(`#${id}`)).toBeInViewport();
  }

  await page.getByRole("link", { name: "Back to top", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
});

test("the selected theme survives a reload and can be switched back", async ({
  page,
}) => {
  const toggle = page.getByRole("button", { name: "Toggle theme" });
  const root = page.locator("html");
  await expect(root).toHaveClass(/\blight\b/);
  await toggle.click();
  await expect(root).toHaveClass(/\bdark\b/);
  await page.reload();
  await expect(root).toHaveClass(/\bdark\b/);
  await toggle.click();
  await expect(root).toHaveClass(/\blight\b/);
});

test("project previews open by keyboard and return focus on Escape", async ({
  page,
}) => {
  for (const { title, imageAlt } of projects) {
    const trigger = page.getByLabel(`Preview ${title}`, { exact: true });
    await trigger.press("Enter");
    const dialog = page.getByRole("dialog", { name: title });
    await expect(dialog).toBeVisible();
    const image = dialog.getByRole("img", { name: imageAlt });
    await expect
      .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
    await checkAccessibility(page, `Preview ${title}`);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  }
});

test("the guitar explains when the browser cannot play audio", async ({
  page,
}) => {
  await page.evaluate(() => {
    Object.defineProperty(window, "AudioContext", { value: undefined });
  });

  const guitar = page.getByRole("group", { name: "Guitar in standard tuning" });
  await guitar
    .getByRole("button", { name: "Play low E string" })
    .press("Enter");
  await expect(
    page.getByText("Audio is unavailable in this browser."),
  ).toBeVisible();
  await expect(guitar.getByRole("button", { disabled: true })).toHaveCount(6);
});

test.describe("mobile", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });

  test("mobile accessibility", async ({ page }) => {
    await checkAccessibility(page, "Homepage");
  });

  test("the menu dismisses on Escape and closes after navigation", async ({
    page,
  }) => {
    const trigger = page.getByRole("button", { name: "Navigation menu" });
    const menu = page.getByRole("group", { name: "Mobile navigation" });
    await trigger.press("Enter");
    await expect(menu).toBeVisible();
    await checkAccessibility(page, "Open navigation");
    await page.keyboard.press("Tab");
    await expect(menu.getByRole("link", { name: "Projects" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    await trigger.tap();
    await menu.getByRole("link", { name: "About" }).tap();
    await expect(menu).toBeHidden();
    await expect(page.locator("#about")).toBeInViewport();
  });

  test("contact validation, failed delivery and successful retry preserve the right fields", async ({
    page,
  }) => {
    const form = page.getByRole("form", { name: "Project inquiry" });
    const name = form.getByLabel("Your name");
    const email = form.getByLabel("Email address");
    const message = form.getByLabel("Message", { exact: true });
    const submit = form.getByRole("button", { name: "Send message" });
    const status = form.getByRole("status");

    await submit.tap();
    await expect(name).toBeFocused();
    await name.fill("Test Visitor");
    await email.fill("reject@example.com");
    await message.fill(" ".repeat(10));
    await submit.tap();
    await expect(message).toHaveAttribute("aria-invalid", "true");
    await expect(message).toBeFocused();
    await checkAccessibility(page, "Message validation");

    const draft = "Can we discuss a new project?";
    await message.fill(draft);
    await submit.tap();
    await expect(status).toContainText("couldn’t confirm delivery");
    await expect(name).toHaveValue("Test Visitor");
    await expect(email).toHaveValue("reject@example.com");
    await expect(message).toHaveValue(draft);
    await checkAccessibility(page, "Delivery failure");

    await email.fill("visitor@example.com");
    await submit.tap();
    await expect(status).toContainText("Message sent");
    await expect(status).toBeFocused();
    await checkAccessibility(page, "Delivery confirmation");
    for (const field of [name, email, message])
      await expect(field).toHaveValue("");
  });
});

test("reverse tabbing keeps contact links below the sticky header", async ({
  page,
}) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  const header = page.getByRole("banner");
  const link = page.locator("#contact nav a").last();
  await page.getByLabel("Your name").focus();
  await link.evaluate((element) =>
    window.scrollBy(0, element.getBoundingClientRect().top),
  );
  await page.keyboard.press("Shift+Tab");
  await expect(link).toBeFocused();
  await expect
    .poll(async () => {
      const bounds = await header.boundingBox();
      const target = await link.boundingBox();
      return bounds && target && target.y >= bounds.y + bounds.height;
    })
    .toBe(true);
});

test("landscape navigation fits without scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 667, height: 375 });
  await page.getByRole("button", { name: "Navigation menu" }).click();
  const menu = page.getByRole("group", { name: "Mobile navigation" });
  await expect(menu).toBeVisible();
  expect(
    await menu.evaluate(
      (element) => element.scrollHeight <= element.clientHeight,
    ),
  ).toBe(true);
});
