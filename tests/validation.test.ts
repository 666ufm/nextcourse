import { describe, expect, it } from "vitest";
import { todoSchema, userSchema } from "@/lib/validation";

/**
 * اختبارات وحدة (Vitest): سريعة وكثيرة، قاعدة هرم الاختبارات.
 * شغّلها بـ: npm test
 */

describe("todoSchema", () => {
  it("يقبل عنواناً صالحاً ويزيل المسافات الزائدة", () => {
    const result = todoSchema.safeParse({ title: "  تعلّم Next.js  " });
    expect(result.success).toBe(true);
    expect(result.data?.title).toBe("تعلّم Next.js");
  });

  it("يرفض العنوان القصير جداً", () => {
    const result = todoSchema.safeParse({ title: "a" });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toBe("العنوان قصير جداً");
  });

  it("يرفض المدخلات المفقودة", () => {
    expect(todoSchema.safeParse({}).success).toBe(false);
  });
});

describe("userSchema", () => {
  it("يقبل مستخدماً صالحاً", () => {
    expect(userSchema.safeParse({ name: "سارة", email: "sara@example.com" }).success).toBe(true);
  });

  it("يرفض بريداً غير صالح", () => {
    const result = userSchema.safeParse({ name: "سارة", email: "not-an-email" });
    expect(result.success).toBe(false);
  });
});
