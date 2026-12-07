"use client";

/**
 * هذا هو الكود نفسه الذي في شريحة CSR: useState + useEffect + fetch.
 * هكذا تعمل تطبيقات React التقليدية (تطبيقات الصفحة الواحدة).
 */
import { useEffect, useState } from "react";

type WeatherData = { city: string; temp: number; updatedAt: string };

async function fetchWeather(): Promise<WeatherData> {
  const r = await fetch("/api/weather?city=الرياض");
  if (!r.ok) throw new Error("فشل جلب الطقس");
  return r.json();
}

export default function Weather() {
  const [data, setData] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);

  // يعمل مرة واحدة بعد ظهور المكوّن في المتصفح
  useEffect(() => {
    fetchWeather().then(setData).catch((e: Error) => setError(e.message));
  }, []);

  function refresh() {
    setData(null);
    fetchWeather().then(setData).catch((e: Error) => setError(e.message));
  }

  if (error) return <p className="error">{error}</p>;

  if (!data) {
    return (
      <div className="card">
        <div className="skeleton" style={{ width: "40%", height: "2.4rem" }} />
        <p className="muted">جاري التحميل في المتصفح…</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 style={{ margin: 0 }}>
        {data.city}: {data.temp}°
      </h2>
      <p className="muted">آخر تحديث: {new Date(data.updatedAt).toLocaleTimeString("ar-SA")}</p>
      <button className="secondary" onClick={refresh}>
        تحديث
      </button>
    </div>
  );
}
