import Link from "next/link";
import Counter from "@/components/counter";

/**
 * الصفحة الرئيسية "/" : مكوّن خادم (الافتراضي).
 * لا يحمل 'use client'، فلا يُرسل أي JavaScript خاص به إلى المتصفح.
 * داخله مكوّن عميل واحد (Counter) للجزء التفاعلي فقط.
 */

const concepts = [
  { href: "/csr", tag: "CSR", title: "العرض في المتصفح", file: "app/csr/weather.tsx" },
  { href: "/orders/42", tag: "SSR", title: "العرض على الخادم عند كل طلب", file: "app/orders/[id]/page.tsx" },
  { href: "/about", tag: "SSG", title: "توليد مسبق وقت البناء", file: "app/about/page.tsx" },
  { href: "/product/1", tag: "PPR", title: "قشرة ثابتة وأجزاء حيّة", file: "app/product/[id]/page.tsx" },
  { href: "/blog", tag: "[slug]", title: "مسار ديناميكي مولَّد مسبقاً", file: "app/blog/[slug]/page.tsx" },
  { href: "/products", tag: "Data", title: "جلب البيانات و use cache", file: "app/products/page.tsx" },
  { href: "/todos", tag: "Server Action", title: "من النموذج إلى قاعدة البيانات", file: "app/todos/actions.ts" },
  { href: "/api/users", tag: "Route Handler", title: "واجهة API عامة (GET و POST)", file: "app/api/users/route.ts" },
];

export default function Home() {
  return (
    <>
      <h1>أمثلة الورشة</h1>
      <p>
        كل بطاقة صفحة تشرح مفهوماً واحداً. افتح الملف المذكور تحتها، واقرأ التعليقات داخله.
      </p>

      <div className="grid">
        {concepts.map((c) => (
          <Link key={c.href} href={c.href}>
            <div className="card">
              <span className="badge">{c.tag}</span>
              <strong>{c.title}</strong>
              <div className="muted">
                <code>{c.file}</code>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <h2 style={{ marginTop: "2rem" }}>مكوّن خادم ومكوّن عميل في صفحة واحدة</h2>
      <div className="explain">
        هذا النص يُولَّد على الخادم. أما العدّاد التالي فمكوّن عميل (<code>&apos;use client&apos;</code>)، لأنه يحتاج{" "}
        <code>useState</code> و <code>onClick</code>.
      </div>
      <Counter />
    </>
  );
}
