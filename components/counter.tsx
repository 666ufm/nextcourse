"use client";

/**
 * مكوّن عميل: يعمل في المتصفح بعد التحميل (شريحة "أين يُنفَّذ الكود؟").
 * القاعدة الذهبية: ابدأ بمكوّن خادم، ولا تضف 'use client' إلا حين تحتاج تفاعلاً.
 */
import { useState } from "react";

export default function Counter() {
  const [n, setN] = useState(0);
  return (
    <div className="card">
      <button onClick={() => setN(n + 1)}>اضغط</button>{" "}
      <span>
        عدد النقرات: <strong>{n}</strong>
      </span>
    </div>
  );
}
