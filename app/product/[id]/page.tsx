import { Suspense } from "react";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";

/**
 * PPR · Partial Prerendering (يتطلب cacheComponents: true في next.config.ts)
 *
 * الصفحة نوعان من المحتوى:
 * 1) ProductInfo: معلومات المنتج نفسها لكل الزوار → "use cache" → تُبنى مسبقاً وتصبح "القشرة" الثابتة.
 * 2) Cart: سلة المستخدم تقرأ cookies() → تختلف لكل زائر → داخل <Suspense> فتُولَّد عند الطلب وتُبثّ إلى مكانها.
 *
 * النتيجة: يرى المستخدم معلومات المنتج فوراً، ثم تصل السلة بعد لحظة،
 * ويظهر مكانها هيكل التحميل (CartSkeleton) حتى تصل.
 */

// generateStaticParams: نخبر Next.js بالمنتجات التي يبني قشرتها مسبقاً وقت البناء.
export async function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }, { id: "3" }];
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <>
      <h1>
        <span className="badge">PPR</span> صفحة منتج
      </h1>

      {/* static → shell: يُبنى مسبقاً */}
      <ProductInfo id={Number(id)} />

      {/* cookies() → stream: يُولَّد عند الطلب */}
      <Suspense fallback={<CartSkeleton />}>
        <Cart />
      </Suspense>

      <div className="explain">
        حدّث الصفحة وراقب: معلومات المنتج تظهر فوراً (من القشرة المبنية مسبقاً)، والسلة تظهر بعد ثانية تقريباً. يجمع
        PPR سرعة SSG وحداثة SSR في صفحة واحدة.
      </div>
    </>
  );
}

/** الجزء الثابت: نفس المحتوى لكل الزوار، فنحفظه في الذاكرة المؤقتة. */
async function ProductInfo({ id }: { id: number }) {
  "use cache";
  const product = await db.product.findUnique({ where: { id } });
  if (!product) notFound();

  return (
    <div className="card">
      <h2 style={{ marginTop: 0 }}>{product.name}</h2>
      <p>{product.description}</p>
      <p>
        السعر: <strong>{product.price} ريال</strong>
      </p>
    </div>
  );
}

/** الجزء الحيّ: يعتمد على كوكي المستخدم، فلا يمكن بناؤه مسبقاً. */
async function Cart() {
  const cookieStore = await cookies();
  const items = Number(cookieStore.get("cart")?.value ?? 2);
  await new Promise((r) => setTimeout(r, 1000)); // نحاكي استعلام السلة من قاعدة البيانات

  return (
    <div className="card">
      <h3 style={{ marginTop: 0 }}>🛒 سلتك</h3>
      <p>
        لديك <strong>{items}</strong> منتجات في السلة.
      </p>
      <p className="muted">وصل هذا الجزء الساعة {new Date().toLocaleTimeString("ar-SA")}</p>
    </div>
  );
}

function CartSkeleton() {
  return (
    <div className="card">
      <div className="skeleton" style={{ width: "30%", marginBottom: "0.6rem" }} />
      <div className="skeleton" style={{ width: "55%" }} />
      <p className="muted">السلة في الطريق…</p>
    </div>
  );
}
