"use client";

/**
 * error.tsx: يلتقط أي خطأ في الصفحات تحته ويعرض هذه الواجهة بدل انهيار التطبيق كله.
 * يجب أن يكون مكوّن عميل، لأن زر "حاول مجدداً" تفاعلي.
 *
 * ملاحظة أمنية: في الإنتاج (npm start) يخفي Next.js نص الخطأ الأصلي القادم من الخادم
 * حتى لا تتسرّب تفاصيل داخلية، ويعطي بدلاً منه رمزاً (digest) تبحث عنه في سجلات الخادم.
 * في وضع التطوير (npm run dev) ترى الرسالة كاملة.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="card">
      <h2 className="error">حدث خطأ</h2>
      {process.env.NODE_ENV === "development" && <p>{error.message}</p>}
      {error.digest && (
        <p className="muted">
          رمز الخطأ: <code>{error.digest}</code> (التفاصيل في سجل الخادم)
        </p>
      )}
      <button onClick={reset}>حاول مجدداً</button>
    </div>
  );
}
