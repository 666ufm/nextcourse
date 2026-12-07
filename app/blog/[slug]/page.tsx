import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";

/**
 * /blog/[slug]: مسار ديناميكي، لكنه يُبنى مسبقاً (SSG).
 *
 * generateStaticParams تعطي Next.js قائمة الروابط الممكنة وقت البناء،
 * فيولّد صفحة HTML جاهزة لكل مقالة. ناتج البناء يعرضها بالرمز ● (SSG).
 */

export async function generateStaticParams() {
  const posts = await db.post.findMany();
  return posts.map((p) => ({ slug: p.slug }));
}

async function getPost(slug: string) {
  "use cache";
  return db.post.findUnique({ where: { slug } });
}

// عنوان الصفحة في المتصفح ومحركات البحث، لكل مقالة على حدة
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  return { title: post?.title ?? "مقالة غير موجودة" };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <article className="card">
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <p className="muted">
        قيمة slug التي وصلت عبر params: <code>{slug}</code>
      </p>
    </article>
  );
}
