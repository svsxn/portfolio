import { AxeBuilder } from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

export async function checkAccessibility(page: Page, state: string) {
  for (const colorScheme of ["light", "dark"] as const) {
    await test.step(`Accessibility — ${state} (${colorScheme})`, async () => {
      // Changing the system theme preserves open dialogs, focus and form state.
      await page.emulateMedia({ colorScheme });
      await expect(page.locator("html")).toHaveClass(
        new RegExp(`\\b${colorScheme}\\b`),
      );
      const { violations } = await new AxeBuilder({ page }).analyze();
      const failures = violations.map(({ id, helpUrl, nodes }) => ({
        id,
        helpUrl,
        elements: nodes.map(({ target, failureSummary }) => ({
          target,
          failureSummary,
        })),
      }));
      expect.soft(failures, `${state} (${colorScheme})`).toEqual([]);
    });
  }
}
