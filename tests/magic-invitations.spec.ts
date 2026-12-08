import { devices, expect, test } from "@playwright/test";

test.use({ ...devices["iPhone 13"], defaultBrowserType: "chromium", reducedMotion: "reduce" });

test("Ruby opens by touch after microphone denial and the wedding date stays inside the box", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator.mediaDevices, "getUserMedia", {
      value: () => Promise.reject(new DOMException("Permission denied", "NotAllowedError")),
    });
  });
  await page.goto("/demo/ruby-romance");
  await page.getByRole("button", { name: "Enable microphone" }).tap();
  await expect(page.getByText("You can still tap or swipe.")).toBeVisible();
  await page.getByRole("button", { name: "Tap to reveal", exact: true }).tap();
  await expect(page.getByRole("heading", { name: "Aditya & Meera" })).toBeVisible();

  const clasp = page.locator("[data-ruby-date-toggle]");
  const box = page.locator("[data-box-phase]");
  const before = await box.evaluate(element => ({ width: element.clientWidth, height: element.clientHeight }));
  await clasp.tap();
  await expect(page.getByRole("table", { name: /wedding is on Sunday the 21st/i })).toBeVisible();
  expect(await box.evaluate(element => ({ width: element.clientWidth, height: element.clientHeight }))).toEqual(before);
  await clasp.tap();
  await expect(box).toHaveAttribute("data-box-phase", "closed");
  await clasp.tap();
  await expect(box).toHaveAttribute("data-box-phase", "revealed");

  await page.locator("summary[data-ruby-letter-toggle]").tap();
  await expect(page.getByText("Dear family and friends,")).toBeVisible();
});

test("Ruby keeps the invitation openable when either reveal video fails", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.route(/\/invitations\/ruby-romance\/(curtain|date)-reveal\.mp4$/, route => route.abort());
  await page.goto("/demo/ruby-romance");
  // A reload can restore the position of the previous visit behind the cover.
  await page.evaluate(() => window.scrollTo({ top: 900, behavior: "instant" }));
  await page.getByRole("button", { name: "Tap to reveal", exact: true }).tap();
  await expect(page.getByRole("heading", { name: "Aditya & Meera" })).toBeVisible({ timeout: 3000 });
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);

  await page.locator("[data-ruby-date-toggle]").tap();
  await expect(page.locator('[data-box-phase="revealed"] time')).toHaveText("21", { timeout: 3000 });
});

test("Birthday opens by tapping the gift ribbon and guests can tap all five candles", async ({ page }) => {
  await page.goto("/demo/birthday-magic");
  const gift = page.getByRole("button", { name: "Tap to unwrap" });
  await expect(gift).toBeEnabled();
  const bounds = await gift.boundingBox();
  expect(bounds).not.toBeNull();
  await page.touchscreen.tap(bounds!.x + bounds!.width / 2, bounds!.y + bounds!.height / 3);
  await expect(page.getByRole("heading", { name: "Kiara" })).toBeVisible();

  await page.getByRole("button", { name: "Pop rose balloon" }).tap();
  await expect(page.getByRole("button", { name: "Popped rose balloon" })).toBeDisabled();
  for (let candle = 1; candle <= 5; candle++) {
    await page.getByRole("button", { name: `Extinguish candle ${candle}` }).tap();
  }
  await expect(page.getByText(/wish made/i)).toBeVisible();
});
