import { expect, test, type Page } from "@playwright/test";
import { worstContrast, type Box } from "./pixels";

const sizes = [
  { width: 360, height: 640 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
];
const paths = ["/", "/adresse-inconnue"];

test.use({ reducedMotion: "reduce" });

// Hides the letters but not what is behind them, then finds the lowest contrast
// of any text on glass that is on screen. Returns it with the words concerned.
async function worstOnGlass(page: Page) {
  const texts = await page.evaluate(() => {
    const found = [];
    const walker = document.createTreeWalker(document.body, 4);
    while (walker.nextNode()) {
      const parent = walker.currentNode.parentElement!;
      if (!parent.closest(".glass") || !walker.currentNode.nodeValue!.trim())
        continue;
      const colour = getComputedStyle(parent).color.match(/\d+/g)!.map(Number);
      parent.style.setProperty("-webkit-text-fill-color", "transparent");
      parent.style.setProperty("text-decoration", "none");
      const range = document.createRange();
      range.selectNodeContents(walker.currentNode);
      const limit = parent.closest("ul")?.getBoundingClientRect();
      for (const box of range.getClientRects()) {
        const x = Math.max(box.left, limit?.left ?? 0, 0);
        const y = Math.max(box.top, 0);
        // The faded end of the link list is clear of the pill's round corner.
        const right = Math.min(
          box.right,
          limit ? limit.right - 24 : Infinity,
          innerWidth,
        );
        const bottom = Math.min(box.bottom, innerHeight);
        if (right - x < 2 || bottom - y < 2) continue;
        // Text that has scrolled under the bar is not being read.
        const covered = [y, bottom - 1].some(
          (edge) =>
            !parent.contains(document.elementFromPoint((x + right) / 2, edge)),
        );
        if (covered) continue;
        found.push({
          words: walker.currentNode.nodeValue!.trim(),
          colour: colour.slice(0, 3) as [number, number, number],
          clip: { x, y, width: right - x, height: bottom - y } as Box,
        });
      }
    }
    return found;
  });
  let worst = { ratio: 21, words: "" };
  for (const { words, colour, clip } of texts) {
    const ratio = await worstContrast(page, clip, colour);
    if (ratio < worst.ratio) worst = { ratio, words };
  }
  return { ...worst, count: texts.length };
}

for (const path of paths) {
  for (const size of sizes) {
    test(`${path} text on glass is readable at ${size.width}px`, async ({
      page,
    }) => {
      test.slow();
      await page.setViewportSize(size);
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const height = await page.evaluate(
        () => document.documentElement.scrollHeight,
      );
      let lowest = 21;
      // Steps shorter than the bar's gap to the next section, so it is measured
      // over every part of the page.
      for (let y = 0; y < height; y += size.height / 3) {
        await page.evaluate((top) => scrollTo({ top, behavior: "instant" }), y);
        const { ratio, words, count } = await worstOnGlass(page);
        expect(count).toBeGreaterThan(0);
        expect(ratio, `${words} at ${Math.round(y)}`).toBeGreaterThanOrEqual(
          4.5,
        );
        lowest = Math.min(lowest, ratio);
      }
      test.info().annotations.push({
        type: "lowest contrast",
        description: lowest.toFixed(2),
      });
    });
  }

  for (const colour of ["white", "black"]) {
    test(`${path} text on glass is readable over pure ${colour}`, async ({
      page,
    }) => {
      await page.goto(path);
      await page.evaluate((colour) => {
        document.body.style.background = colour;
        for (const part of document.querySelectorAll<HTMLElement>(
          "main, main *, footer",
        )) {
          if (!part.closest(".glass")) part.style.background = colour;
        }
        for (const cloth of document.querySelectorAll<SVGElement>(
          ".stage > .cloth",
        )) {
          cloth.style.display = "none";
        }
      }, colour);
      for (const glass of await page.locator(".glass").all()) {
        await glass.scrollIntoViewIfNeeded();
        const { ratio, words } = await worstOnGlass(page);
        expect(ratio, words).toBeGreaterThanOrEqual(4.5);
        test.info().annotations.push({
          type: "lowest contrast",
          description: ratio.toFixed(2),
        });
      }
    });
  }
}

const expectSolid = async (page: Page) => {
  const glass = page.locator(".glass");
  expect(await glass.count()).toBeGreaterThan(1);
  for (const pane of await glass.all()) {
    await expect(pane).toHaveCSS("backdrop-filter", "none");
    // An opaque colour is written without a fourth value.
    await expect(pane).toHaveCSS("background-color", /^rgb\(/);
  }
  for (const rim of await page.locator(".rim").all()) {
    await expect(rim).toBeHidden();
  }
};

test("glass is clear by default", async ({ page }) => {
  await page.goto("/");
  for (const pane of await page.locator(".glass").all()) {
    await expect(pane).toHaveCSS("backdrop-filter", /blur/);
  }
  await expect(page.locator(".rim").first()).toBeVisible();
});

test("glass is solid with reduced transparency", async ({ page, context }) => {
  const session = await context.newCDPSession(page);
  await session.send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-transparency", value: "reduce" }],
  });
  await page.goto("/");
  await expectSolid(page);
});

test("glass is solid with forced colours", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/");
  await expectSolid(page);
});

test("glass is solid where blur is not supported", async ({ page }) => {
  await page.goto("/");
  // Drops the rules such a browser would skip.
  const dropped = await page.evaluate(() => {
    let count = 0;
    for (const sheet of document.styleSheets) {
      for (let i = sheet.cssRules.length - 1; i >= 0; i--) {
        const rule = sheet.cssRules[i];
        if (
          rule instanceof CSSSupportsRule &&
          rule.conditionText.includes("backdrop-filter")
        ) {
          sheet.deleteRule(i);
          count++;
        }
      }
    }
    return count;
  });
  expect(dropped).toBeGreaterThan(0);
  await expectSolid(page);
});

test("few surfaces are blurred at once, and gently", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto("/");
  const height = await page.evaluate(
    () => document.documentElement.scrollHeight,
  );
  for (let y = 0; y < height; y += 320) {
    const radii = await page.evaluate((top) => {
      scrollTo({ top, behavior: "instant" });
      return [...document.querySelectorAll("*")]
        .filter((element) => {
          const box = element.getBoundingClientRect();
          return box.bottom > 0 && box.top < innerHeight;
        })
        .map((element) => getComputedStyle(element).backdropFilter)
        .filter((filter) => filter !== "none")
        .map((filter) => Number(filter.match(/blur\((\d+)px\)/)![1]));
    }, y);
    expect(radii.length).toBeLessThanOrEqual(2);
    for (const radius of radii) expect(radius).toBeLessThanOrEqual(16);
  }
});

for (const size of [sizes[0], sizes[2]]) {
  test(`the bar never hides the focused element at ${size.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(size);
    await page.goto("/");
    const total = await page.locator("a").count();
    const seen = new Set<string>();
    for (const key of ["Tab", "Shift+Tab"]) {
      for (let i = 0; i < total; i++) {
        await page.keyboard.press(key);
        const name = await page.evaluate(() =>
          document.activeElement === document.body
            ? null
            : document.activeElement!.textContent!.trim(),
        );
        // Focus leaves the page between the last link and the first.
        if (name === null) continue;
        await expect
          .poll(
            () =>
              page.evaluate(() => {
                const element = document.activeElement!;
                const box = element.getBoundingClientRect();
                return element.contains(
                  document.elementFromPoint(
                    box.x + box.width / 2,
                    box.y + box.height / 2,
                  ),
                );
              }),
            { message: name },
          )
          .toBe(true);
        seen.add(name);
      }
    }
    expect(seen.size).toBe(total);
  });
}
