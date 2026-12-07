import Link from "next/link";

/** تظهر عند استدعاء notFound() أو عند زيارة رابط غير موجود. */
export default function NotFound() {
  return (
    <div className="card">
      <h2>الصفحة غير موجودة</h2>
      <Link href="/">العودة إلى الرئيسية</Link>
    </div>
  );
}
