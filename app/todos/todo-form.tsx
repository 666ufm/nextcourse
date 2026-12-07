"use client";

/**
 * النموذج مكوّن عميل فقط لأنه يعرض حالة الإرسال ورسالة الخطأ (useActionState).
 * لكن السطر المهم هو <form action={formAction}>: الدالة نفسها تعمل على الخادم.
 *
 * ملاحظة: النموذج يعمل حتى لو كان JavaScript معطّلاً في المتصفح (Progressive Enhancement).
 */
import { useActionState, useRef, useEffect } from "react";
import { addTodo, type FormState } from "./actions";

export default function TodoForm() {
  const [state, formAction, pending] = useActionState<FormState, FormData>(addTodo, {});
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={formAction} style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
      <input name="title" placeholder="مهمة جديدة…" aria-label="عنوان المهمة" style={{ flex: 1 }} />
      <button type="submit" disabled={pending}>
        {pending ? "جاري الحفظ…" : "إضافة"}
      </button>
      {state.error && (
        <p className="error" role="alert" style={{ width: "100%", margin: 0 }}>
          {state.error}
        </p>
      )}
    </form>
  );
}
