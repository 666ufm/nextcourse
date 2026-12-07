/**
 * قاعدة بيانات وهمية في الذاكرة، تحاكي واجهة Prisma (db.todo.create ...).
 *
 * الهدف: أن يعمل المشروع فوراً بأمر `npm run dev` دون إعداد قاعدة بيانات.
 * في مشروع حقيقي تستبدل هذا الملف بـ:
 *
 *   import { PrismaClient } from "@prisma/client";
 *   export const db = new PrismaClient();
 *
 * وتبقى بقية الملفات كما هي تقريباً، لأن أسماء الدوال متطابقة.
 * ملاحظة: البيانات هنا تُمسح عند إعادة تشغيل الخادم.
 */

export type Todo = { id: number; title: string; done: boolean; ownerId: string };
export type Product = { id: number; name: string; price: number; description: string };
export type Order = { id: number; status: "قيد التجهيز" | "تم الشحن" | "تم التسليم"; total: number };
export type Post = { slug: string; title: string; body: string };
export type User = { id: number; name: string; email: string };

/** تأخير مصطنع يحاكي زمن الاستعلام من قاعدة بيانات حقيقية. */
const latency = (ms = 600) => new Promise((r) => setTimeout(r, ms));

const store = {
  todos: [
    { id: 1, title: "تثبيت Node.js", done: true, ownerId: "u1" },
    { id: 2, title: "قراءة توثيق App Router", done: false, ownerId: "u1" },
  ] as Todo[],
  products: [
    { id: 1, name: "لوحة مفاتيح", price: 249, description: "لوحة مفاتيح ميكانيكية بإضاءة خلفية." },
    { id: 2, name: "شاشة 27 بوصة", price: 1199, description: "شاشة بدقة 4K لتجربة برمجة مريحة." },
    { id: 3, name: "سماعات", price: 399, description: "سماعات بعزل للضوضاء." },
  ] as Product[],
  orders: [
    { id: 7, status: "تم التسليم", total: 249 },
    { id: 42, status: "قيد التجهيز", total: 1598 },
  ] as Order[],
  posts: [
    { slug: "hello", title: "مرحباً بالعالم", body: "أول مقالة في المدونة. تُبنى هذه الصفحة وقت next build." },
    { slug: "next-intro", title: "مقدمة إلى Next.js", body: "Next.js إطار مبني على React يجمع الواجهة والخادم." },
  ] as Post[],
  users: [{ id: 1, name: "سارة", email: "sara@example.com" }] as User[],
};

export const db = {
  todo: {
    async findMany({ where }: { where: { ownerId: string } }) {
      await latency(300);
      return store.todos.filter((t) => t.ownerId === where.ownerId);
    },
    async create({ data }: { data: { title: string; ownerId: string } }) {
      const todo: Todo = { id: Date.now(), done: false, ...data };
      store.todos.push(todo);
      return todo;
    },
    async update({ where, data }: { where: { id: number; ownerId: string }; data: { done: boolean } }) {
      const todo = store.todos.find((t) => t.id === where.id && t.ownerId === where.ownerId);
      if (!todo) throw new Error("المهمة غير موجودة");
      todo.done = data.done;
      return todo;
    },
    async delete({ where }: { where: { id: number; ownerId: string } }) {
      store.todos = store.todos.filter((t) => !(t.id === where.id && t.ownerId === where.ownerId));
    },
  },
  product: {
    async findMany() {
      await latency();
      return store.products;
    },
    async findUnique({ where }: { where: { id: number } }) {
      await latency();
      return store.products.find((p) => p.id === where.id) ?? null;
    },
  },
  order: {
    async findUnique({ where }: { where: { id: number } }) {
      await latency(800);
      return store.orders.find((o) => o.id === where.id) ?? null;
    },
  },
  post: {
    async findMany() {
      return store.posts;
    },
    async findUnique({ where }: { where: { slug: string } }) {
      return store.posts.find((p) => p.slug === where.slug) ?? null;
    },
  },
  user: {
    async findMany() {
      return store.users;
    },
    async create({ data }: { data: { name: string; email: string } }) {
      const user: User = { id: store.users.length + 1, ...data };
      store.users.push(user);
      return user;
    },
  },
};
