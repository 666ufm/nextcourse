import { expect, test } from "@playwright/test";

/**
 * اختبار شامل E2E (Playwright): يفتح متصفحاً حقيقياً ويجرّب التطبيق كما يجرّبه المستخدم.
 * أبطأ من اختبارات الوحدة، لذلك نكتب عدداً قليلاً منها للمسارات المهمة.
 *
 * أول مرة: npx playwright install chromium
 * ثم:     npm run test:e2e
 */

test("المستخدم يسجّل الدخول ويضيف مهمة", async ({ page }) => {
  await page.goto("/todos");

  await page.getByRole("button", { name: "تسجيل دخول تجريبي" }).click();
  await expect(page.getByText("مرحباً")).toBeVisible();

  await page.getByLabel("عنوان المهمة").fill("مهمة من Playwright");
  await page.getByRole("button", { name: "إضافة" }).click();

  await expect(page.getByText("مهمة من Playwright")).toBeVisible();
});

test("الخادم يرفض عنواناً قصيراً", async ({ page }) => {
  await page.goto("/todos");
  await page.getByRole("button", { name: "تسجيل دخول تجريبي" }).click();

  await page.getByLabel("عنوان المهمة").fill("a");
  await page.getByRole("button", { name: "إضافة" }).click();

  await expect(page.getByText("العنوان قصير جداً")).toBeVisible();
});

test("API المستخدمين يرفض بريداً غير صالح", async ({ request }) => {
  const res = await request.post("/api/users", { data: { name: "سارة", email: "bad" } });
  expect(res.status()).toBe(400);
});
