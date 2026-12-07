import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // يفعّل Cache Components، ومعه العرض الجزئي المسبق (PPR):
  // ما لا يعتمد على الطلب يُبنى مسبقاً كقشرة ثابتة،
  // وما يقرأ بيانات الطلب داخل <Suspense> يُولَّد عند الطلب ويُبثّ.
  cacheComponents: true,

  // للنشر عبر Docker على أي خادم Node (شريحة "النشر").
  output: "standalone",
};

export default nextConfig;
