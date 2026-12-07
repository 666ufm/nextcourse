import { connection, NextResponse, type NextRequest } from "next/server";
import { db } from "@/lib/db";
import { userSchema } from "@/lib/validation";

/**
 * Route Handler: واجهة API عامة في app/api/users/route.ts → /api/users
 *
 * متى نستخدم Route Handler بدل Server Action؟
 * - Server Action: لنماذج صفحاتك أنت داخل التطبيق نفسه.
 * - Route Handler: حين يحتاج طرف خارجي (تطبيق جوال، خدمة أخرى، webhook)
 *   إلى رابط API ثابت يستقبل GET و POST.
 *
 * جرّب من الطرفية:
 *   curl http://localhost:3000/api/users
 *   curl -X POST http://localhost:3000/api/users \
 *        -H "Content-Type: application/json" \
 *        -d '{"name":"أحمد","email":"ahmad@example.com"}'
 *   curl -X POST http://localhost:3000/api/users -H "Content-Type: application/json" -d '{"name":"x"}'
 */

// GET /api/users: قائمة المستخدمين
export async function GET() {
  // connection() يخبر Next.js أن هذا الرد يُولَّد عند كل طلب، فلا يبنيه مسبقاً كملف ثابت
  await connection();
  const users = await db.user.findMany();
  return NextResponse.json(users);
}

// POST /api/users: إنشاء مستخدم جديد
export async function POST(request: NextRequest) {
  // 1) اقرأ الجسم بأمان: قد لا يكون JSON صالحاً
  const body = await request.json().catch(() => null);

  // 2) تحقّق من المدخلات على الخادم دائماً
  const parsed = userSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "مدخلات غير صالحة", issues: parsed.error.issues.map((i) => i.message) },
      { status: 400 },
    );
  }

  // 3) (في تطبيق حقيقي: تحقّق هنا من هوية المستدعي وصلاحيته، مثل مفتاح API أو جلسة)

  // 4) احفظ وأعد الاستجابة برمز 201 Created
  const user = await db.user.create({ data: parsed.data });
  return NextResponse.json(user, { status: 201 });
}
