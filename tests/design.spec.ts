import { expect, test, type Page, type Response } from "@playwright/test";

const sizes = [
  { width: 360, height: 640 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
];

// Finds where the white letters of an element start and end, in pixels.
async function letterEdges(page: Page, selector: string) {
  const box = (await page.locator(selector).boundingBox())!;
  const { width } = page.viewportSize()!;
  // The middle of the line, clear of the letters above and below.
  const clip = {
    x: 0,
    y: box.y + box.height * 0.45,
    width,
    height: box.height * 0.3,
  };
  const png = (await page.screenshot({ clip })).toString("base64");
  // The site's policy blocks data images, so read the pixels on a blank page.
  const blank = await page.context().newPage();
  const edges = await blank.evaluate(
    async ({ png, limit }) => {
      const image = new Image();
      image.src = `data:image/png;base64,${png}`;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = image.width;
      canvas.height = image.height;
      const context = canvas.getContext("2d")!;
      context.drawImage(image, 0, 0);
      const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
      let left = Infinity;
      let right = 0;
      for (let i = 0; i < data.length; i += 4) {
        const x = (i / 4) % canvas.width;
        if (x < limit && data[i] > 200 && data[i + 2] > 200) {
          left = Math.min(left, x);
          right = Math.max(right, x);
        }
      }
      return { left, right };
    },
    { png, limit: box.x + box.width + 10 },
  );
  await blank.close();
  return edges;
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

    test(`cloth never covers the text at ${size.width}px`, async ({ page }) => {
      await page.setViewportSize(size);
      await page.goto("/");
      const cloths = await page.locator("svg:visible").all();
      expect(cloths.length).toBeGreaterThan(0);
      const texts = await page
        .locator("nav a, h1 span, h1 ~ p, h1 ~ a, #contact a")
        .all();
      for (const cloth of cloths) {
        const a = (await cloth.boundingBox())!;
        for (const text of texts) {
          const b = (await text.boundingBox())!;
          const overlaps =
            a.x < b.x + b.width &&
            b.x < a.x + a.width &&
            a.y < b.y + b.height &&
            b.y < a.y + a.height;
          expect(overlaps, await text.innerText()).toBe(false);
        }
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
