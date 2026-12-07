"use server";

/**
 * Server Actions: دوال تعمل على الخادم وتُستدعى مباشرة من النموذج.
 * Next.js ينشئ طلب HTTP نيابة عنك، فلا حاجة لكتابة API يدوي.
 *
 * ⚠️ تنبيه أمني: كل Server Action نقطة نهاية عامة، أي شخص يستطيع استدعاءها.
 * لذلك كل دالة هنا تتبع الخطوات الأربع نفسها:
 *   1) تحقّق من هوية المستخدم
 *   2) تحقّق من المدخلات (Zod)
 *   3) نفّذ العملية على قاعدة البيانات
 *   4) revalidatePath لتعرض الصفحة البيانات الجديدة فوراً
 */

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { todoSchema } from "@/lib/validation";

export type FormState = { error?: string; ok?: boolean };

/** الدالة الأساسية من شريحة "Server Actions"، مع إضافة التحقق. */
export async function addTodo(_prev: FormState, formData: FormData): Promise<FormState> {
  // 1) الهوية
  const user = await requireUser().catch(() => null);
  if (!user) return { error: "سجّل الدخول أولاً" };

  // 2) المدخلات
  const parsed = todoSchema.safeParse({ title: formData.get("title") });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  // 3) قاعدة البيانات
  await db.todo.create({ data: { title: parsed.data.title, ownerId: user.id } });

  // 4) تحديث الصفحة
  revalidatePath("/todos");
  return { ok: true };
}

/** Server Action تُستدعى من زر عبر .bind لتمرير المعرّف. */
export async function toggleTodo(id: number, done: boolean) {
  const user = await requireUser();
  await db.todo.update({ where: { id, ownerId: user.id }, data: { done } });
  revalidatePath("/todos");
}

export async function deleteTodo(id: number) {
  const user = await requireUser();
  // where يتضمن ownerId: لا يستطيع مستخدم حذف مهام غيره حتى لو أرسل معرّفاً آخر
  await db.todo.delete({ where: { id, ownerId: user.id } });
  revalidatePath("/todos");
}

/** تسجيل دخول وهمي للعرض: يضع كوكي "user". */
export async function login() {
  (await cookies()).set("user", "u1", { httpOnly: true, sameSite: "lax", path: "/" });
  revalidatePath("/todos");
}

export async function logout() {
  (await cookies()).delete("user");
  revalidatePath("/todos");
}
