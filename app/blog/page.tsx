import Link from "next/link";
import { db } from "@/lib/db";

/**
 * /blog: قائمة المقالات (SSG).
 * "use cache" يجعل نتيجة الاستعلام محفوظة، فتُبنى الصفحة كاملة وقت البناء.
 */
export const metadata = { title: "المدونة" };

async function getPosts() {
  "use cache";
  return db.post.findMany();
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <>
      <h1>
        <span className="badge">SSG + [slug]</span> المدونة
      </h1>
      <div className="explain">
        المجلد <code>[slug]</code> يجعل المسار ديناميكياً: <code>/blog/hello</code> و <code>/blog/next-intro</code>{" "}
        يستخدمان الملف نفسه <code>app/blog/[slug]/page.tsx</code>.
      </div>
      {posts.map((p) => (
        <Link key={p.slug} href={`/blog/${p.slug}`}>
          <div className="card">
            <strong>{p.title}</strong>
            <div className="muted">
              <code>/blog/{p.slug}</code>
            </div>
          </div>
        </Link>
      ))}
    </>
  );
}
