import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

/**
 * layout.tsx: هيكل مشترك يحيط بكل الصفحات (شريحة "التوجيه في App Router").
 * يبقى ثابتاً عند التنقل بين الصفحات، فلا يُعاد رسمه.
 */

export const metadata: Metadata = {
  title: { default: "ورشة Next.js", template: "%s · ورشة Next.js" },
  description: "أمثلة عملية على مفاهيم Next.js: SSR و SSG و CSR و PPR و Server Actions و Route Handlers",
};

const links = [
  { href: "/", label: "الرئيسية" },
  { href: "/csr", label: "CSR" },
  { href: "/orders/42", label: "SSR" },
  { href: "/about", label: "SSG" },
  { href: "/product/1", label: "PPR" },
  { href: "/blog", label: "المدونة" },
  { href: "/products", label: "جلب البيانات" },
  { href: "/todos", label: "Server Actions" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <header className="site-header">
          <strong>{process.env.NEXT_PUBLIC_APP_NAME ?? "ورشة Next.js"}</strong>
          <nav>
            {links.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
