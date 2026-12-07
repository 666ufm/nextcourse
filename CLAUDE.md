# مشروع أمثلة ورشة Next.js

مشروع تعليمي: كل صفحة تشرح مفهوماً واحداً من Next.js 16 (App Router).

## الأوامر
- `npm run dev` تشغيل التطوير على http://localhost:3000
- `npm run build` بناء الإنتاج (يعرض نوع كل صفحة: ○ ◐ ƒ)
- `npm test` اختبارات الوحدة (Vitest)
- `npm run test:e2e` اختبارات شاملة (Playwright)
- `npm run lint` و `npm run typecheck`

## الأعراف
- مكوّنات الخادم هي الافتراضي. لا تضف `'use client'` إلا للتفاعل.
- `cacheComponents: true` مفعّل: أي قراءة لبيانات الطلب (cookies, params) تكون داخل `<Suspense>`، وأي بيانات ثابتة تُغلَّف بـ `"use cache"`.
- كل Server Action: تحقّق من الهوية (`requireUser`) ثم من المدخلات (Zod في `lib/validation.ts`) ثم `revalidatePath`.
- `lib/db.ts` قاعدة بيانات وهمية بواجهة Prisma. لا تضف مكتبات قواعد بيانات دون طلب.
- التعليقات والنصوص بالعربية. كل ملف مثال يبدأ بتعليق يشرح المفهوم.
- شغّل `npm run lint && npm test` بعد كل تعديل.
