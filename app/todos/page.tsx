import { Suspense } from "react";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { deleteTodo, login, logout, toggleTodo } from "./actions";
import TodoForm from "./todo-form";

/**
 * /todos: مثال Server Actions كامل (إضافة، تعديل، حذف، تسجيل دخول).
 *
 * المسار: نموذج في المتصفح → Server Action (تتحقّق ثم تحفظ) → قاعدة البيانات → revalidatePath
 *
 * جرّب:
 * - أضف مهمة قبل تسجيل الدخول: ترفض الـ Action الطلب.
 * - سجّل الدخول ثم أضف مهمة من حرف واحد: يرفضها Zod برسالة خطأ.
 * - أضف مهمة صحيحة: تظهر فوراً بفضل revalidatePath.
 */
export const metadata = { title: "Server Actions" };

export default function TodosPage() {
  return (
    <>
      <h1>
        <span className="badge">Server Actions</span> قائمة المهام
      </h1>
      <div className="explain">
        افتح <code>app/todos/actions.ts</code>: كل دالة تتحقّق من الهوية، ثم من المدخلات، ثم تحفظ، ثم تستدعي{" "}
        <code>revalidatePath</code>.
      </div>

      {/* القائمة تقرأ كوكي المستخدم، فهي ديناميكية ويجب أن تكون داخل Suspense */}
      <Suspense fallback={<div className="card skeleton" style={{ height: "10rem" }} />}>
        <TodoList />
      </Suspense>
    </>
  );
}

async function TodoList() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className="card">
        <p>لم تسجّل الدخول بعد. جرّب الإضافة الآن، وسترى أن الخادم يرفض الطلب.</p>
        <TodoForm />
        <form action={login} style={{ marginTop: "1rem" }}>
          <button className="secondary">تسجيل دخول تجريبي</button>
        </form>
      </div>
    );
  }

  const todos = await db.todo.findMany({ where: { ownerId: user.id } });

  return (
    <div className="card">
      <div style={{ display: "flex", gap: "0.8rem", alignItems: "center", marginBottom: "1rem" }}>
        <span>مرحباً {user.name}.</span>
        <form action={logout}>
          <button className="secondary">تسجيل خروج</button>
        </form>
      </div>

      <TodoForm />

      <ul className="todos">
        {todos.map((t) => (
          <li key={t.id} className={t.done ? "done" : ""}>
            {/* .bind يمرّر المعرّف إلى الـ Action دون حقول مخفية */}
            <form action={toggleTodo.bind(null, t.id, !t.done)}>
              <button className="secondary" aria-label={t.done ? "إلغاء الإنجاز" : "إنجاز"}>
                {t.done ? "↺" : "✓"}
              </button>
            </form>
            <span className="title">{t.title}</span>
            <form action={deleteTodo.bind(null, t.id)}>
              <button className="secondary" aria-label="حذف">
                🗑
              </button>
            </form>
          </li>
        ))}
        {todos.length === 0 && <li className="muted">لا توجد مهام.</li>}
      </ul>
    </div>
  );
}
