import { NextResponse, type NextRequest } from "next/server";
import { getWeather } from "@/lib/weather";

/**
 * Route Handler: GET /api/weather?city=...
 *
 * يستخدمه مكوّن CSR في app/csr/weather.tsx.
 * المفتاح السري لخدمة الطقس يبقى هنا على الخادم (lib/weather.ts)،
 * والمتصفح يرى النتيجة فقط.
 */
export async function GET(request: NextRequest) {
  const city = request.nextUrl.searchParams.get("city") ?? "الرياض";
  const weather = await getWeather(city);
  return NextResponse.json(weather);
}
