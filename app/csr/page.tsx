import Weather from "./weather";

/**
 * CSR · Client-Side Rendering
 *
 * الصفحة نفسها مكوّن خادم بسيط، لكن الجزء المهم (Weather) مكوّن عميل:
 * يصل إلى المتصفح فارغاً، ثم يجلب البيانات من /api/weather ويبني نفسه هناك.
 *
 * جرّب: افتح "عرض المصدر" (Ctrl+U) في المتصفح. لن تجد درجة الحرارة في HTML،
 * ستجد فقط مؤشر التحميل. هذا ما يجعل CSR ضعيفاً في محركات البحث.
 */
export const metadata = { title: "CSR" };

export default function CsrPage() {
  return (
    <>
      <h1>
        <span className="badge">CSR</span> العرض في المتصفح
      </h1>
      <div className="explain">
        الخادم يرسل HTML شبه فارغ. المتصفح يحمّل JavaScript، ثم يطلب البيانات من{" "}
        <code>/api/weather</code>، ثم يعرضها. لاحظ مؤشر التحميل في البداية.
      </div>
      <Weather />
      <p className="muted">
        يناسب: لوحات تحكم تفاعلية خلف تسجيل الدخول. انتبه: شاشة تحميل في البداية، وحجم JavaScript أكبر، وضعف في
        SEO.
      </p>
    </>
  );
}
