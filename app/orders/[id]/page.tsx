import { notFound } from "next/navigation";
import { db } from "@/lib/db";

/**
 * SSR · Server-Side Rendering
 *
 * المجلد [id] يجعل الرابط متغيّراً: /orders/42 و /orders/7 يستخدمان هذا الملف نفسه،
 * وتصل القيمة عبر params (في Next.js 16 هي Promise، لذلك نكتب await).
 *
 * لأن رقم الطلب لا يُعرف إلا عند وصول الطلب، لا يمكن بناء الصفحة مسبقاً:
 * الخادم يجلب الطلب من قاعدة البيانات ويولّد HTML كاملاً لكل زائر.
 *
 * جرّب: /orders/42 ثم /orders/7 ثم /orders/999 (غير موجود → not-found)
 * ثم /orders/abc (رقم غير صالح → error.tsx).
 * لاحظ loading.tsx يظهر أثناء انتظار قاعدة البيانات.
 */

async function getOrder(id: number) {
  return db.order.findUnique({ where: { id } });
}

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const orderId = Number(id);
  if (!Number.isInteger(orderId)) {
    throw new Error(`رقم الطلب "${id}" غير صالح`); // يلتقطه error.tsx
  }

  const order = await getOrder(orderId);
  if (!order) notFound(); // يعرض not-found.tsx

  return (
    <>
      <h1>
        <span className="badge">SSR</span> الطلب رقم {id}
      </h1>
      <div className="card">
        <p>
          الحالة: <strong>{order.status}</strong>
        </p>
        <p>
          الإجمالي: <strong>{order.total} ريال</strong>
        </p>
        <p className="muted">وُلِّدت هذه الصفحة على الخادم الساعة {new Date().toLocaleTimeString("ar-SA")}</p>
      </div>
      <div className="explain">
        حدّث الصفحة: يتغيّر الوقت في كل مرة، لأن الخادم يولّد الصفحة من جديد عند كل طلب. وافتح &quot;عرض
        المصدر&quot;: ستجد الحالة والإجمالي داخل HTML نفسه، بعكس CSR.
      </div>
      <p className="muted">
        يناسب: صفحات يتغيّر محتواها حسب الرابط أو المستخدم. انتبه: كل زائر ينتظر الخادم، والضغط عليه يزيد مع الزوار.
      </p>
    </>
  );
}
