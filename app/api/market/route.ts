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
  const crop = String(url.searchParams.get("crop") ?? "").trim();
  if (!crop) {
    return NextResponse.json(
      { error: "Missing `crop` query param." },
      { status: 400 },
    );
  }

  const apiKey = process.env.MARKET_API_KEY;
  const template = process.env.MARKET_API_URL_TEMPLATE;

  if (!apiKey || !template) {
    return NextResponse.json(
      {
        error:
          "Market API not configured. Set MARKET_API_KEY and MARKET_API_URL_TEMPLATE in `.env.local`.",
      },
      { status: 501 },
    );
  }

  const requestUrl = replaceTemplate(template, {
    key: apiKey,
    crop,
  });

  const resp = await fetch(requestUrl).catch(() => null);
  if (!resp) {
    return NextResponse.json(
      { error: "Market request failed." },
      { status: 500 },
    );
  }

  const json = await resp.json().catch(() => null);
  if (!resp.ok) {
    return NextResponse.json(
      { error: json?.error?.message ?? "Market request failed." },
      { status: 500 },
    );
  }

  // Keep it generic since market APIs vary a lot.
  const summary =
    json?.price != null || json?.data != null
      ? JSON.stringify(json).slice(0, 700)
      : `Market data loaded: ${JSON.stringify(json).slice(0, 700)}`;

  return NextResponse.json({ summary });
}

