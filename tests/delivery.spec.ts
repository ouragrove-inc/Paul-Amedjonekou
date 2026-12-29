import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { email } from "../src/data/profile";

for (const path of ["/", "/adresse-inconnue"]) {
  test(`${path} is served with security headers`, async ({ request }) => {
    const headers = (await request.get(path)).headers();
    const policy = headers["content-security-policy"];
    expect(policy).toContain("default-src 'none'");
    expect(policy).toContain("frame-ancestors 'none'");
    expect(policy).not.toMatch(/script-src|unsafe/);
    expect(headers["strict-transport-security"]).toContain("max-age=31536000");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    for (const feature of ["camera=()", "microphone=()", "geolocation=()"]) {
      expect(headers["permissions-policy"]).toContain(feature);
    }
  });

  test(`${path} works under its own policy`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (/content security policy/i.test(message.text()))
        errors.push(message.text());
    });
    await page.goto(path, { waitUntil: "networkidle" });
    await expect(page.getByRole("contentinfo")).toHaveCSS(
      "background-color",
      "rgb(23, 25, 74)",
    );
    expect(errors).toEqual([]);
  });

  test(`${path} refuses injected scripts`, async ({ page }) => {
    await page.route(
      (url) => url.pathname === path,
      async (route) => {
        const response = await route.fetch();
        const body = (await response.text()).replace(
          "</body>",
          "<script>document.title = 'injected'</script></body>",
        );
        await route.fulfill({ response, body });
      },
    );
    await page.goto(path);
    await expect(page.locator("body > script")).toHaveCount(1);
    await expect(page).not.toHaveTitle("injected");
  });
}

test("email is excluded from host obfuscation", () => {
  expect(readFileSync("dist/index.html", "utf8")).toMatch(
    new RegExp(`<!--email_off-->\\s*${email}\\s*<!--/email_off-->`),
  );
});
