# أمثلة ورشة Next.js

مشروع Next.js 16 فيه مثال يعمل لكل مفهوم شرحناه في الورشة. كل ملف يبدأ بتعليق يشرح الفكرة، وماذا تجرّب لتراها بنفسك.

## التشغيل

```bash
npm install
cp .env.example .env.local
npm run dev
```

ثم افتح http://localhost:3000. المتطلبات: Node.js 20.9 أو أحدث.

لا تحتاج قاعدة بيانات: الملف `lib/db.ts` قاعدة وهمية في الذاكرة بنفس أسماء دوال Prisma (`db.todo.create` وغيرها)، وتُمسح بياناتها عند إعادة التشغيل.

## خريطة المفاهيم

| المفهوم | الرابط | الملف | الشريحة |
|---|---|---|---|
| مكوّن خادم ومكوّن عميل | `/` | `app/page.tsx` و `components/counter.tsx` | أين يُنفَّذ الكود؟ |
| **CSR** العرض في المتصفح | `/csr` | `app/csr/weather.tsx` | CSR |
| **SSR** العرض عند كل طلب | `/orders/42` | `app/orders/[id]/page.tsx` | SSR |
| **SSG** التوليد وقت البناء | `/about` | `app/about/page.tsx` | SSG |
| **PPR** قشرة ثابتة وأجزاء حيّة | `/product/1` | `app/product/[id]/page.tsx` | PPR |
| مسار ديناميكي `[slug]` مبني مسبقاً | `/blog/hello` | `app/blog/[slug]/page.tsx` | التوجيه |
| جلب البيانات و `"use cache"` | `/products` | `app/products/page.tsx` | جلب البيانات |
| **Server Actions** | `/todos` | `app/todos/actions.ts` | Server Actions |
| **Route Handler** (GET و POST) | `/api/users` | `app/api/users/route.ts` | Server Actions: وماذا عن API عام؟ |
| Route Handler يحمي مفتاحاً سرياً | `/api/weather` | `app/api/weather/route.ts` و `lib/weather.ts` | الأمان |
| `layout` و `loading` و `error` و `not-found` | كل الصفحات | `app/layout.tsx`، `app/orders/[id]/loading.tsx`، `app/error.tsx`، `app/not-found.tsx` | التوجيه |
| التحقق من المدخلات (Zod) | | `lib/validation.ts` | مكدّس التطبيق |
| المصادقة والتحقق من الهوية | | `lib/auth.ts` | الأمان |
| اختبارات الوحدة (Vitest) | | `tests/validation.test.ts` | الجودة |
| اختبارات شاملة (Playwright) | | `e2e/todos.spec.ts` | الجودة |
| ذاكرة المشروع لـ Claude Code | | `CLAUDE.md` | خصّص Claude Code |
| النشر عبر Docker | | `Dockerfile` و `next.config.ts` | النشر |

## شاهد الفرق بين طرق العرض

وضع التطوير (`npm run dev`) يولّد كل الصفحات عند كل طلب حتى يسهل العمل. لترى السلوك الحقيقي، ابنِ التطبيق:

```bash
npm run build
npm start
```

ناتج البناء يعرض نوع كل صفحة:

```
┌ ○ /                         ← Static: SSG
├ ○ /about          15m  1y   ← Static: تُبنى مرة وتُخدَم للجميع
├ ƒ /api/users                ← Dynamic: يعمل عند كل طلب
├   /blog/[slug]
│ ├ ○ /blog/hello             ← مبني مسبقاً عبر generateStaticParams
├   /orders/[id]
│ └ ◐ /orders/[id]            ← SSR: هيكل التحميل مبني مسبقاً، والطلب يُولَّد عند الزيارة
├   /product/[id]
│ ├ ◐ /product/1              ← PPR: قشرة ثابتة + سلة تُبثّ
└ ◐ /todos                    ← يقرأ كوكي المستخدم داخل Suspense
```

جرّب بعد ذلك:

1. **SSG:** حدّث `/about` عدة مرات، فيبقى وقت التوليد ثابتاً.
2. **SSR:** حدّث `/orders/42`، فيتغيّر الوقت في كل مرة. ثم جرّب `/orders/999` (غير موجود) و `/orders/abc` (خطأ).
3. **CSR:** افتح "عرض المصدر" (Ctrl+U) في `/csr`. لن تجد درجة الحرارة في HTML، ستجد مؤشر التحميل فقط.
4. **PPR:** حدّث `/product/1`. المنتج يظهر فوراً، والسلة بعد ثانية.

> **لماذا تظهر صفحة SSR بالرمز ◐ وليس ƒ؟** في Next.js 16 مع `cacheComponents`، حتى الصفحة الديناميكية بالكامل يُبنى هيكل تحميلها (`loading.tsx`) مسبقاً ويُرسل فوراً، ثم يُبثّ المحتوى المولَّد على الخادم. المحتوى نفسه SSR: يُولَّد عند كل طلب، ويصل كاملاً داخل HTML.

## جرّب الـ API من الطرفية

```bash
curl http://localhost:3000/api/users

curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"أحمد","email":"ahmad@example.com"}'

# مدخلات غير صالحة → 400
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" -d '{"name":"x"}'
```

## الاختبارات

```bash
npm test                        # Vitest
npx playwright install chromium # مرة واحدة
npm run test:e2e                # Playwright: يبني التطبيق ويشغّله تلقائياً
```

## تمارين مع Claude Code

افتح المجلد في الطرفية واكتب `claude`، ثم جرّب الخطوات الخمس من الورشة:

1. **استكشف:** «اقرأ مجلد app واشرح الفرق بين صفحة about وصفحة orders. لا تعدّل شيئاً.»
2. **خطّط:** «اقترح خطة لإضافة تاريخ استحقاق للمهام في ‎/todos‎.»
3. **نفّذ:** «نفّذ الخطة، واكتب اختبار Vitest للتحقق من التاريخ أولاً.»
4. **تحقّق:** «شغّل npm run lint و npm test وأصلح الأخطاء.»
5. **ثبّت:** «اكتب رسالة commit مناسبة.»

أفكار أخرى: بحث في المهام، استبدال `lib/db.ts` بـ Prisma و SQLite، أو تسجيل دخول حقيقي بـ Auth.js.
