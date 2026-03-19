import { NextResponse } from "next/server";

function replaceTemplate(
  template: string,
  vars: Record<string, string>,
) {
  let out = template;
  for (const [k, v] of Object.entries(vars)) {
    out = out.replaceAll(`{${k}}`, encodeURIComponent(v));
  }
  return out;
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const city = String(url.searchParams.get("city") ?? "").trim();
  if (!city) {
    return NextResponse.json(
      { error: "Missing `city` query param." },
      { status: 400 },
    );
  }

  const apiKey = process.env.WEATHER_API_KEY;
  const template = process.env.WEATHER_API_URL_TEMPLATE;

  if (!apiKey) {
    return NextResponse.json(
      {
        error: "Weather API not configured. Set WEATHER_API_KEY in `.env.local`.",
      },
      { status: 501 },
    );
  }

  const requestUrl = template
    ? replaceTemplate(template, { key: apiKey, city })
    : `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city,
      )}&appid=${encodeURIComponent(apiKey)}&units=metric`;

  const resp = await fetch(requestUrl).catch(() => null);
  if (!resp) {
    return NextResponse.json(
      { error: "Weather request failed." },
      { status: 500 },
    );
  }

  const json = await resp.json().catch(() => null);
  if (!resp.ok) {
    return NextResponse.json(
      { error: json?.error?.message ?? "Weather request failed." },
      { status: 500 },
    );
  }

  const summary =
    json?.main?.temp != null && json?.weather?.[0]?.description
      ? `Temp: ${json.main.temp} C. Condition: ${json.weather[0].description}.`
      : json?.current?.temp_c && json?.current?.condition?.text
        ? `Temp: ${json.current.temp_c} C. Condition: ${json.current.condition.text}.`
        : `Weather data loaded: ${JSON.stringify(json).slice(0, 600)}`;

  return NextResponse.json({ summary });
}

