import { d as db, s as systemSettings } from './index-CiCsy5kU.js';
import { eq } from 'drizzle-orm';
import { j as json } from './index-4sqywP0I.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import './utils-BAX50FA_.js';

const POST = async ({ request }) => {
  const row = await db.select().from(systemSettings).where(eq(systemSettings.key, "weather_api_key")).get();
  const apiKey = row?.value;
  if (!apiKey) {
    return json({ error: "APIキーが設定されていません" }, { status: 503 });
  }
  const { city, lat, lng, unit = "metric" } = await request.json();
  let url;
  if (city) {
    url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=${unit}&lang=ja`;
  } else if (lat !== void 0 && lng !== void 0) {
    url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=${apiKey}&units=${unit}&lang=ja`;
  } else {
    return json({ error: "locationが指定されていません" }, { status: 400 });
  }
  try {
    const res = await fetch(url);
    if (!res.ok) {
      return json({ error: `API error: ${res.status}` }, { status: 502 });
    }
    const data = await res.json();
    return json({
      temp: data.main.temp,
      feelsLike: data.main.feels_like,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      condition: data.weather[0].main,
      description: data.weather[0].description,
      city: data.name
    });
  } catch (e) {
    return json({ error: String(e) }, { status: 500 });
  }
};

export { POST };
//# sourceMappingURL=_server.ts-BvTGdjQY.js.map
