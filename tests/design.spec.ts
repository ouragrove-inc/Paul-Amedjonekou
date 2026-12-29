import { expect, test, type Page, type Response } from "@playwright/test";
import { readPixels } from "./pixels";

const sizes = [
  { width: 360, height: 640 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
];

// Finds where the white letters of an element start and end, in pixels.
async function letterEdges(page: Page, selector: string) {
  const box = (await page.locator(selector).boundingBox())!;
  // The middle of the line, clear of the letters above and below, and no wider
  // than the glass, because the cloth around it has white threads too.
  const clip = {
    x: Math.floor(box.x) - 10,
    y: box.y + box.height * 0.45,
    width: Math.ceil(box.width) + 20,
    height: box.height * 0.3,
  };
  const edges = await readPixels(
    page,
    clip,
    ({ data, width }) => {
      let left = Infinity;
      let right = 0;
      for (let i = 0; i < data.length; i += 4) {
        const x = (i / 4) % width;
        if (data[i] > 200 && data[i + 2] > 200) {
          left = Math.min(left, x);
          right = Math.max(right, x);
        }
      }
      return { left, right };
    },
    null,
  );
  return { left: clip.x + edges.left, right: clip.x + edges.right };
}

test.describe("still", () => {
  test.use({ reducedMotion: "reduce" });

  for (const size of sizes) {
    test(`name forms a block at ${size.width}px`, async ({ page }) => {
      await page.setViewportSize(size);
      await page.goto("/");
      await page.evaluate(() => document.fonts.ready);
      const wide = await letterEdges(page, ".name-wide");
      const narrow = await letterEdges(page, ".name-narrow");
      const tolerance = (narrow.right - narrow.left) * 0.02;
      expect(Math.abs(wide.left - narrow.left)).toBeLessThan(tolerance);
      expect(Math.abs(wide.right - narrow.right)).toBeLessThan(tolerance);
    });

    test(`nothing covers the text on glass at ${size.width}px`, async ({
      page,
    }) => {
      await page.setViewportSize(size);
      await page.goto("/");
      const texts = await page
        .locator("h1 span, h1 ~ p, h1 ~ a, #contact h2, #contact p, #contact a")
        .all();
      expect(texts.length).toBe(7);
      for (const text of texts) {
        await text.scrollIntoViewIfNeeded();
        const onTop = await text.evaluate((element) => {
          const box = element.getBoundingClientRect();
          return [0.02, 0.5, 0.98].every((part) =>
            element.contains(
              document.elementFromPoint(
                box.x + box.width * part,
                box.y + box.height / 2,
              ),
            ),
          );
        });
        expect(onTop, await text.innerText()).toBe(true);
        // The rim is drawn above the glass, so text must stay inside it.
        const inside = await text.evaluate((element) => {
          const box = element.getBoundingClientRect();
          const pane = element.closest(".pane")!;
          const rim = parseFloat(
            getComputedStyle(pane.querySelector(".rim")!).paddingLeft,
          );
          const edge = pane.getBoundingClientRect();
          return (
            box.left >= edge.left + rim &&
            box.right <= edge.right - rim &&
            box.top >= edge.top + rim &&
            box.bottom <= edge.bottom - rim
          );
        });
        expect(inside, await text.innerText()).toBe(true);
      }
    });
  }

  test("nothing moves with reduced motion", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  });
});

test("motion plays once", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const repeats = await page
    .locator(".strip")
    .evaluateAll((strips) =>
      strips.map((strip) => getComputedStyle(strip).animationIterationCount),
    );
  expect(repeats.length).toBeGreaterThan(0);
  expect(new Set(repeats)).toEqual(new Set(["1"]));
});

test("training sits inside the degree on the timeline", async ({ page }) => {
  await page.goto("/");
  const bar = (label: string) =>
    page.locator("#parcours").getByText(label, { exact: true }).boundingBox();
  const degree = (await bar("2023 – 2026"))!;
  const training = (await bar("2024 – 2025"))!;
  const year = degree.width / 4;
  expect(training.x).toBeCloseTo(degree.x + year, 0);
  expect(training.width).toBeCloseTo(year * 2, 0);
});

test("page weighs less than 200 KB", async ({ page }) => {
  const responses: Response[] = [];
  page.on("response", (response) => responses.push(response));
  await page.goto("/", { waitUntil: "networkidle" });
  const files = await Promise.all(responses.map((response) => response.body()));
  const bytes = files.reduce((total, file) => total + file.length, 0);
  // Page, styles and two fonts: proves everything was counted.
  expect(bytes).toBeGreaterThan(100_000);
  expect(bytes).toBeLessThan(200_000);
});

test("decoration is hidden from assistive technology", async ({ page }) => {
  await page.goto("/");
  const total = await page.locator("svg").count();
  await expect(page.locator('svg[aria-hidden="true"]')).toHaveCount(total);
});
