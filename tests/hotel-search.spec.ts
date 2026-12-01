import { expect, test, type Page } from "@playwright/test";

const dayMs = 86_400_000;
const tehranDay = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tehran" });
const today = new Date(`${tehranDay.format(new Date())}T12:00:00Z`);
const iso = (offset: number) => new Date(today.getTime() + offset * dayMs).toISOString().slice(0, 10);
const dayLabel = new Intl.DateTimeFormat("fa-IR", { timeZone: "UTC", year: "numeric", month: "2-digit", day: "2-digit" });
const firstSunday = (7 - today.getUTCDay()) % 7;

function searchLink(rooms = 1, guests = 2) {
  return `/?destination=shiraz&checkIn=${iso(firstSunday)}&checkOut=${iso(firstSunday + 1)}&rooms=${rooms}&guests=${guests}`;
}

function calendarDay(page: Page, offset: number) {
  const day = new Date(today.getTime() + offset * dayMs);
  const key = dayLabel.format(day).replaceAll("/", "-");
  return page.getByRole("dialog").locator(`[data-day="${key}"]`).getByRole("button");
}

test("shows a calendar skeleton while its code is loading", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const scriptsReady = Promise.withResolvers<void>();
  await page.route("**/_next/static/chunks/**", async (route) => {
    if (route.request().resourceType() === "script") await scriptsReady.promise;
    await route.continue();
  });

  const calendar = page.getByRole("dialog", { name: "تاریخ ورود" });
  try {
    await page.getByRole("button", { name: /^تاریخ ورود/ }).click();
    await expect(calendar).toBeVisible();
    await expect(calendar.getByRole("status")).toHaveText("در حال بارگذاری تقویم");
    await expect(calendar.locator(".loading-shape").first()).toBeVisible();
  } finally {
    scriptsReady.resolve();
  }
  await expect(calendar.getByRole("grid")).toBeVisible();
  await expect(calendar.getByText("در حال بارگذاری تقویم")).toBeHidden();
});

test("searches on mobile, respects calendar boundaries and keeps editing within reach", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const city = page.getByRole("combobox", { name: "شهر مقصد" });
  await city.fill("شیرا");
  await page.getByRole("option", { name: "شیراز" }).click();
  await page.getByRole("button", { name: /^تاریخ ورود/ }).click();
  await expect(calendarDay(page, 0)).toBeEnabled();
  const previous = calendarDay(page, -1);
  if (await previous.count()) await expect(previous).toBeDisabled();
  await calendarDay(page, 0).click();

  const checkout = page.getByRole("button", { name: /^تاریخ خروج/ });
  await checkout.click();
  const sameDay = calendarDay(page, 0);
  if (await sameDay.count()) await expect(sameDay).toBeDisabled();
  await calendarDay(page, 1).click();
  await page.getByRole("button", { name: "جست‌وجوی هتل", exact: true }).click();

  const heading = page.getByRole("heading", { name: "هتل‌های شیراز" });
  await expect(heading).toBeFocused();
  await expect(heading).toBeInViewport();
  await expect(page).toHaveURL(new RegExp(`checkIn=${iso(0)}&checkOut=${iso(1)}`));
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));

  const toolbar = page.getByRole("navigation", { name: "کنترل‌های جست‌وجو" });
  await expect(toolbar).toBeInViewport();
  await expect(toolbar).toHaveCSS("position", "fixed");
  await toolbar.getByRole("button", { name: "ویرایش جست‌وجو" }).click();
  const edit = page.getByRole("dialog", { name: "ویرایش جست‌وجو" });
  await expect(edit.getByRole("combobox", { name: "شهر مقصد" })).toHaveValue("شیراز");
  await edit.getByRole("button", { name: /^تاریخ ورود/ }).click();
  await expect(page.getByRole("dialog", { name: "تاریخ ورود" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(edit).toBeVisible();
  await expect(page.getByRole("dialog", { name: "تاریخ ورود" })).toBeHidden();
  await edit.getByRole("combobox", { name: "شهر مقصد" }).fill("کیش");
  await page.getByRole("option", { name: "کیش" }).click();
  await edit.getByRole("button", { name: "جست‌وجوی هتل", exact: true }).click();
  await expect(page.getByRole("heading", { name: "هتل‌های کیش" })).toBeFocused();
});

test("keeps the desktop toolbar available and restores applied filters from the URL", async ({ page }) => {
  await page.setViewportSize({ width: 1100, height: 380 });
  await page.goto(searchLink());
  await expect(page.getByRole("article")).toHaveCount(3);
  const toolbar = page.getByRole("navigation", { name: "کنترل‌های جست‌وجو" });
  await page.evaluate(async () => {
    await document.fonts.ready;
    window.scrollTo(0, document.documentElement.scrollHeight);
  });
  await expect.poll(() => toolbar.evaluate((nav) => Math.round(nav.getBoundingClientRect().top))).toBe(12);
  await expect(toolbar).toHaveAttribute("data-docked", "true");
  await expect(toolbar).toHaveCSS("position", "sticky");

  const scrollBeforeSort = await page.evaluate(() => window.scrollY);
  const filterTrigger = toolbar.getByRole("button", { name: /فیلتر و مرتب‌سازی/ });
  const filters = page.getByRole("dialog", { name: "فیلتر و مرتب‌سازی نتایج" });
  await filterTrigger.click();
  await filters.getByLabel("مرتب‌سازی", { exact: true }).click();
  await page.getByRole("option", { name: "بیشترین امتیاز" }).click();
  await filters.getByRole("button", { name: "اعمال فیلتر و مرتب‌سازی" }).click();
  await expect(page).toHaveURL(/sort=rating-desc/);
  await expect(page.getByRole("article").first()).toHaveAccessibleName("هتل نارنجستان");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(scrollBeforeSort);

  const editTrigger = toolbar.getByRole("button", { name: "ویرایش جست‌وجو" });
  await editTrigger.click();
  const edit = page.getByRole("dialog", { name: "ویرایش جست‌وجو" });
  await edit.getByRole("combobox", { name: "شهر مقصد" }).fill("کیش");
  await page.getByRole("option", { name: "کیش" }).click();
  await edit.getByRole("button", { name: "بستن" }).click();
  await expect(edit).toBeHidden();

  await filterTrigger.click();
  await filters.getByRole("checkbox", { name: "۴ ستاره" }).focus();
  await page.keyboard.press("Space");
  await filters.getByRole("button", { name: "اعمال فیلتر و مرتب‌سازی" }).click();
  await expect(page).toHaveURL(/destination=shiraz.*&stars=4/);
  await expect(page.getByRole("article")).toHaveCount(1);
  await editTrigger.click();
  await expect(edit.getByRole("combobox", { name: "شهر مقصد" })).toHaveValue("کیش");
  await edit.getByRole("button", { name: "بستن" }).click();
  await expect(edit).toBeHidden();

  await page.reload();
  await expect(page.getByRole("article")).toHaveCount(1);
  await expect(toolbar.getByRole("link", { name: "حذف فیلتر ۴ ستاره" })).toBeVisible();
  await toolbar.getByRole("link", { name: "حذف فیلتر ۴ ستاره" }).click();
  await expect(page).not.toHaveURL(/stars=/);
  await expect(page.getByRole("article")).toHaveCount(3);
});

test("distinguishes no availability from filters with no matches", async ({ page }) => {
  await page.goto(searchLink(8, 16));
  await expect(page.getByRole("heading", { name: "هتل قابل نمایش پیدا نشد" })).toBeVisible();
  await expect(page.getByRole("button", { name: "ویرایش جست‌وجو" })).toBeEnabled();
  await expect(page.getByRole("button", { name: "فیلتر و مرتب‌سازی" })).toBeDisabled();

  await page.goto(searchLink() + "&maxPrice=0");
  await expect(page.getByRole("heading", { name: "هیچ هتلی با این فیلترها پیدا نشد" })).toBeVisible();
  await page.getByRole("link", { name: "پاک کردن فیلترها" }).click();
  await expect(page.getByRole("article")).toHaveCount(3);
});

test("keeps a single usable toolbar across repeated search edits", async ({ page }) => {
  await page.setViewportSize({ width: 1100, height: 380 });
  await page.goto(searchLink().replace("destination=shiraz", "destination=tehran"));
  await expect(page.getByRole("article")).toHaveCount(3);
  const toolbar = page.getByRole("navigation", { name: "کنترل‌های جست‌وجو" });
  const editTrigger = toolbar.getByRole("button", { name: "ویرایش جست‌وجو", exact: true });
  const filterTrigger = toolbar.getByRole("button", { name: /فیلتر و مرتب‌سازی/ });
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(toolbar).toHaveAttribute("data-docked", "true");
  const originalToolbar = await toolbar.elementHandle();
  const observation = await page.evaluateHandle(() => {
    const selector = 'nav[aria-label="کنترل‌های جست‌وجو"]';
    const peaks = { toolbars: 0, editTriggers: 0, filterTriggers: 0 };
    function countControls() {
      peaks.toolbars = Math.max(peaks.toolbars, document.querySelectorAll(selector).length);
      const buttons = Array.from(document.querySelectorAll(`${selector} button`));
      peaks.editTriggers = Math.max(peaks.editTriggers, buttons.filter((button) => button.textContent?.trim() === "ویرایش جست‌وجو").length);
      peaks.filterTriggers = Math.max(peaks.filterTriggers, buttons.filter((button) => button.textContent?.trim().startsWith("فیلتر و مرتب‌سازی")).length);
    }
    countControls();
    const observer = new MutationObserver(countControls);
    observer.observe(document.body, { childList: true, subtree: true });
    return {
      stop() {
        observer.disconnect();
        return peaks;
      },
    };
  });

  await editTrigger.click();
  const edit = page.getByRole("dialog", { name: "ویرایش جست‌وجو" });
  await edit.getByRole("combobox", { name: "شهر مقصد" }).fill("مشهد");
  await page.getByRole("option", { name: "مشهد" }).click();
  await edit.getByRole("button", { name: "جست‌وجوی هتل", exact: true }).click();

  await expect(page.getByRole("heading", { name: "هتل‌های مشهد" })).toBeVisible();
  await expect(toolbar).toHaveCount(1);
  await expect(toolbar).toContainText("مشهد");
  await expect(toolbar).not.toContainText("تهران");
  await expect(page.getByRole("article")).toHaveCount(3);
  await expect(editTrigger).toHaveCount(1);
  await expect(filterTrigger).toHaveCount(1);

  const filters = page.getByRole("dialog", { name: "فیلتر و مرتب‌سازی نتایج" });
  await filterTrigger.click();
  await expect(filters).toBeVisible();
  await filters.getByRole("button", { name: "بستن" }).click();
  await expect(filters).toBeHidden();

  await editTrigger.click();
  await expect(edit.getByRole("combobox", { name: "شهر مقصد" })).toHaveValue("مشهد");
  await edit.getByLabel("تعداد مسافران", { exact: true }).click();
  await page.getByRole("option", { name: "۳", exact: true }).click();
  await edit.getByRole("button", { name: "جست‌وجوی هتل", exact: true }).click();
  await expect(page).toHaveURL(/destination=mashhad.*&guests=3/);
  await expect(toolbar).toContainText("۳ مسافر");
  await editTrigger.click();
  await expect(edit.getByLabel("تعداد مسافران", { exact: true })).toContainText("۳");
  await edit.getByRole("button", { name: "بستن" }).click();
  await expect(edit).toBeHidden();
  await filterTrigger.click();
  await expect(filters).toBeVisible();

  expect(await originalToolbar.evaluate((element) => element.isConnected)).toBe(true);
  expect(await observation.evaluate((state) => state.stop())).toEqual({ toolbars: 1, editTriggers: 1, filterTriggers: 1 });
  await originalToolbar.dispose();
  await observation.dispose();
});
