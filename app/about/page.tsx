/**
 * SSG · Static Site Generation
 *
 * هذه الصفحة لا تقرأ أي شيء من الطلب (لا cookies ولا headers ولا searchParams)،
 * لذلك يولّدها Next.js مرة واحدة أثناء `next build` كملف HTML جاهز،
 * وكل زائر بعدها يستلم الملف نفسه فوراً دون أن يعمل الخادم من جديد.
 *
 * جرّب: npm run build ثم انظر إلى ناتج البناء. ستجد بجانب /about الرمز ○ (Static).
 * ثم npm start وحدّث الصفحة عدة مرات: وقت البناء أدناه لا يتغيّر.
 */
export const metadata = { title: "SSG: من نحن" };

// مع cacheComponents يجب أن تكون القيم المتغيّرة (مثل الوقت) داخل "use cache"
// حتى تُحفظ مع الصفحة المبنية مسبقاً.
async function getBuildTime() {
  "use cache";
  return new Date().toISOString();
}

export default async function About() {
  const builtAt = await getBuildTime();

  return (
    <>
      <h1>
        <span className="badge">SSG</span> من نحن
      </h1>
      <div className="card">
        <p>نحن فريق ورشة Next.js. هذه صفحة تعريفية لا يتغيّر محتواها مع كل زائر.</p>
        <p className="muted">
          وقت توليد الصفحة: <code>{builtAt}</code>
        </p>
      </div>
      <div className="explain">
        في وضع التطوير (<code>npm run dev</code>) تُولَّد الصفحات عند كل طلب لتسهيل العمل، لذلك يتغيّر الوقت. شغّل{" "}
        <code>npm run build &amp;&amp; npm start</code> لترى السلوك الحقيقي: الوقت يبقى ثابتاً.
      </div>
      <p className="muted">
        يناسب: مدونة، توثيق، صفحات تعريفية. انتبه: المحتوى يبقى كما كان وقت البناء، ولتغييره تعيد البناء والنشر.
      </p>
    </>
  );
}
