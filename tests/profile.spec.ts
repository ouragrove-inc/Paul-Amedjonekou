import { expect, test } from "@playwright/test";
import { email, sections } from "../src/data/profile";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("name, goal and contact link fit the first phone screen", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 640 });
  const main = page.getByRole("main");
  for (const item of [
    main.getByRole("heading", { level: 1 }),
    main.getByText("Je recherche un stage en ressources humaines."),
    main.getByRole("link", { name: "Me contacter" }),
  ]) {
    await expect(item).toBeInViewport({ ratio: 1 });
  }
});

test("each section has one heading, in order", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 2 })).toHaveText(
    sections.map(({ title }) => title),
  );
});

test("navigation links bring their section into view", async ({ page }) => {
  const nav = page.getByRole("navigation", { name: "Sections" });
  await expect(nav.getByRole("link")).toHaveCount(sections.length);
  for (const { id, title } of sections) {
    await nav.getByRole("link", { name: title }).click();
    await expect(page).toHaveURL(`/#${id}`);
    await expect(
      page.getByRole("heading", { level: 2, name: title }),
    ).toBeInViewport();
  }
});

test("email is visible and opens a message", async ({ page }) => {
  await expect(page.getByRole("link", { name: email })).toHaveAttribute(
    "href",
    `mailto:${email}`,
  );
});

test("partial knowledge is described as partial", async ({ page }) => {
  const skills = page.locator("#competences");
  await expect(skills).toContainText("Notions de paie et de droit du travail");
  await expect(
    skills.getByRole("listitem").filter({ hasText: "Anglais" }),
  ).toContainText("Niveau élémentaire");
});

test("unconfirmed dates are left out", async ({ page }) => {
  const entry = page.locator("#experience");
  await expect(entry).toContainText("Animateur de groupes");
  await expect(entry).not.toContainText(/\d{4}/);
  await expect(page.getByRole("main")).not.toContainText(/à compléter|\[|\]/);
});

test("no photos", async ({ page }) => {
  await expect(page.locator("img, picture, video, svg image")).toHaveCount(0);
});

test("404 page has no section links", async ({ page }) => {
  await page.goto("/adresse-inconnue");
  await expect(page.getByRole("navigation")).toHaveCount(0);
});
