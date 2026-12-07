import { Suspense } from "react";
import { cacheLife } from "next/cache";
import { db } from "@/lib/db";

/**
 * جلب البيانات في مكوّن الخادم (شريحة "جلب البيانات").
 *
 * - بلا useEffect: المكوّن async، ينتظر البيانات ثم يرسم الصفحة جاهزة.
 * - الأسرار في أمان: الاستعلام يبقى على الخادم، ولا يصل مفتاح قاعدة البيانات إلى المتصفح.
 * - تخزين مؤقت عند الحاجة: "use cache" + cacheLife تحدّد مدة صلاحية النتيجة.
 *
 * قارن هذا الملف بـ app/csr/weather.tsx: نفس الهدف (عرض بيانات)، بنصف الكود تقريباً.
 */
export const metadata = { title: "جلب البيانات" };

async function getProducts() {
  "use cache";
  cacheLife("hours"); // أعد الجلب من قاعدة البيانات مرة كل ساعة تقريباً
  return db.product.findMany();
}

export default function ProductsPage() {
  return (
    <>
      <h1>
        <span className="badge">Data Fetching</span> المنتجات
      </h1>
      <div className="explain">
        لا <code>useState</code> ولا <code>useEffect</code> ولا <code>fetch(&apos;/api/...&apos;)</code>: المكوّن يستعلم
        من قاعدة البيانات مباشرة لأنه يعمل على الخادم.
      </div>
      <Suspense fallback={<div className="card skeleton" style={{ height: "8rem" }} />}>
        <ProductList />
      </Suspense>
    </>
  );
}

async function ProductList() {
  const products = await getProducts();

  return (
    <div className="card">
      <table>
        <thead>
          <tr>
            <th>المنتج</th>
            <th>السعر</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.price} ريال</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
