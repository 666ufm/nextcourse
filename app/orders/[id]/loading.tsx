/**
 * loading.tsx: واجهة تظهر فوراً أثناء انتظار page.tsx.
 * يغلّف Next.js الصفحة تلقائياً بـ <Suspense fallback={<Loading />}>.
 */
export default function Loading() {
  return (
    <>
      <div className="skeleton" style={{ width: "50%", height: "2.2rem", marginBottom: "1rem" }} />
      <div className="card">
        <div className="skeleton" style={{ width: "60%", marginBottom: "0.6rem" }} />
        <div className="skeleton" style={{ width: "40%" }} />
        <p className="muted">الخادم يجلب الطلب من قاعدة البيانات…</p>
      </div>
    </>
  );
}
