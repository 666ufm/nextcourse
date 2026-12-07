import "server-only";
import { cookies } from "next/headers";

/**
 * مصادقة مبسّطة للعرض فقط: المستخدم يُعرف من كوكي اسمه "user".
 * في مشروع حقيقي استخدم Auth.js أو Clerk (شريحة "مكدّس التطبيق").
 *
 * import "server-only" يمنع استيراد هذا الملف في مكوّن عميل بالخطأ:
 * سيفشل البناء بدل أن يتسرّب منطق المصادقة إلى المتصفح.
 */
export async function getCurrentUser() {
  const cookieStore = await cookies();
  const id = cookieStore.get("user")?.value;
  if (!id) return null;
  return { id, name: id === "u1" ? "مشارك الورشة" : "زائر" };
}

/** نسخة تُستخدم في Server Actions و Route Handlers: ترمي خطأ إن لم يسجّل المستخدم دخوله. */
export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) throw new Error("غير مصرّح: سجّل الدخول أولاً");
  return user;
}
