import "server-only";

/**
 * مثال على حماية الأسرار: المفتاح يُقرأ من متغيرات البيئة على الخادم فقط.
 * لا يحمل بادئة NEXT_PUBLIC_، لذلك لا يصل إلى المتصفح أبداً.
 */
export async function getWeather(city: string) {
  const apiKey = process.env.WEATHER_API_KEY ?? "demo-secret-key";
  // في مشروع حقيقي: fetch(`https://api.example.com/weather?city=${city}&key=${apiKey}`)
  void apiKey;
  await new Promise((r) => setTimeout(r, 1200)); // نحاكي بطء خدمة خارجية
  const temp = 18 + Math.round(Math.random() * 20);
  return { city, temp, updatedAt: new Date().toISOString() };
}
