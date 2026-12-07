import { z } from "zod";

/**
 * مخططات Zod: نتحقّق من كل مدخل على الخادم قبل أن يصل إلى قاعدة البيانات،
 * حتى لو تحقّقنا منه في المتصفح (شريحة "الأمان").
 */

export const todoSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "العنوان قصير جداً")
    .max(100, "العنوان طويل جداً"),
});

export const userSchema = z.object({
  name: z.string().trim().min(2, "الاسم مطلوب"),
  email: z.email("بريد إلكتروني غير صالح"),
});
