import type { Page } from "@playwright/test";

export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

type Rgb = [number, number, number];

// Runs `read` on the pixels of part of the screen. The site's policy blocks
// data images, so the pixels are decoded on a blank page.
export async function readPixels<Input, Output>(
  page: Page,
  clip: Box,
  read: (image: ImageData, input: Input) => Output,
  input: Input,
): Promise<Output> {
  const png = (await page.screenshot({ clip })).toString("base64");
  const blank = await page.context().newPage();
  const result = await blank.evaluate(
    async ({ png, source, input }) => {
      const image = new Image();
      image.src = `data:image/png;base64,${png}`;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = image.width;
      canvas.height = image.height;
      const context = canvas.getContext("2d")!;
      context.drawImage(image, 0, 0);
      const data = context.getImageData(0, 0, canvas.width, canvas.height);
      return new Function(`return (${source})`)()(data, input) as unknown;
    },
    { png, source: read.toString(), input },
  );
  await blank.close();
  return result as Output;
}

// The lowest contrast between a text colour and any pixel in `clip`.
export function worstContrast(page: Page, clip: Box, text: Rgb) {
  return readPixels(
    page,
    clip,
    ({ data }, text) => {
      const light = (rgb: ArrayLike<number>) =>
        [0.2126, 0.7152, 0.0722].reduce((sum, weight, i) => {
          const c = rgb[i] / 255;
          return (
            sum +
            weight * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
          );
        }, 0);
      const own = light(text);
      let worst = 21;
      for (let i = 0; i < data.length; i += 4) {
        const behind = light(data.subarray(i, i + 3));
        const ratio =
          (Math.max(own, behind) + 0.05) / (Math.min(own, behind) + 0.05);
        worst = Math.min(worst, ratio);
      }
      return worst;
    },
    text,
  );
}
