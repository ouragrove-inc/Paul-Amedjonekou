import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  { name: "home", path: "/", heading: "Paul Amedjonekou" },
  { name: "404", path: "/adresse-inconnue", heading: "Page introuvable" },
];

for (const { name, path, heading } of pages) {
  test.describe(name, () => {
    test("has one heading and French metadata", async ({ page }) => {
      await page.goto(path);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toContainText(heading);
      await expect(page.locator("html")).toHaveAttribute("lang", "fr");
      await expect(page).toHaveTitle(/\S/);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        "content",
        /\S/,
      );
    });

    test("has one of each landmark", async ({ page }) => {
      await page.goto(path);
      for (const role of ["banner", "main", "contentinfo"] as const) {
        await expect(page.getByRole(role)).toHaveCount(1);
      }
    });

    test("skip link is first, visible and moves focus", async ({ page }) => {
      await page.goto(path);
      await page.keyboard.press("Tab");
      const skip = page.getByRole("link", { name: "Aller au contenu" });
      await expect(skip).toBeFocused();
      const box = await skip.boundingBox();
      expect(box?.width).toBeGreaterThan(50);
      expect(box?.height).toBeGreaterThan(20);
      await page.keyboard.press("Enter");
      await expect(page.getByRole("main")).toBeFocused();
    });

    test("fits a 320px screen", async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 640 });
      await page.goto(path);
      const width = await page.evaluate(
        () => document.documentElement.scrollWidth,
      );
      expect(width).toBeLessThanOrEqual(320);
    });

    test("has no accessibility violations", async ({ page }) => {
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations).toEqual([]);
    });

    test("stays on its own origin and stores nothing", async ({
      page,
      context,
      baseURL,
    }) => {
      const external: string[] = [];
      page.on("request", (request) => {
        if (new URL(request.url()).origin !== baseURL)
          external.push(request.url());
      });
      await page.goto(path, { waitUntil: "networkidle" });
      expect(external).toEqual([]);
      expect(await context.cookies()).toEqual([]);
      expect(
        await page.evaluate(() => localStorage.length + sessionStorage.length),
      ).toBe(0);
    });
  });
}

test("unknown address returns 404 and links home", async ({ page }) => {
  const response = await page.goto("/adresse-inconnue");
  expect(response?.status()).toBe(404);
  await page.getByRole("link", { name: "Retour à l’accueil" }).click();
  await expect(page).toHaveURL("/");
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("content and links work", async ({ page }) => {
    await page.goto("/adresse-inconnue");
    await expect(page.getByRole("main")).toContainText("n’existe pas");
    await page.getByRole("link", { name: "Retour à l’accueil" }).click();
    await expect(page.getByRole("main")).toContainText(
      "Je recherche un stage en ressources humaines",
    );
  });
});

test("built files contain no phone number", () => {
  const files = readdirSync("dist", { recursive: true, encoding: "utf8" });
  const text = files.filter((file) => /\.(html|js|css|svg|json)$/.test(file));
  expect(text.length).toBeGreaterThan(0);
  for (const file of text) {
    const content = readFileSync(join("dist", file), "utf8");
    expect(content, file).not.toMatch(/tel:|(\+|00)228[\s.-]?\d/);
    expect(content, file).not.toMatch(/\b[79]\d([\s.-]?\d{2}){3}\b/);
  }
});
