import { NextResponse } from "next/server";

type GeminiPart = { text?: string };
type GeminiResponse = {
  candidates?: Array<{
    content?: {
      parts?: Array<GeminiPart | null> | null;
    } | null;
  }>;
};

type Body = { message?: string };

function getGeminiText(json: unknown): string | null {
  const typed = json as GeminiResponse | null | undefined;
  const firstPartText = typed?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (typeof firstPartText === "string") return firstPartText;

  const parts = typed?.candidates?.[0]?.content?.parts;
  const joined =
    parts
      ?.map((p) => p?.text)
      .filter((t): t is string => typeof t === "string")
      .join("\n") ?? "";

  return joined.length ? joined : null;
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as Body;
  const message = (body.message ?? "").trim();
  if (!message) {
    return NextResponse.json({ error: "Missing `message`." }, { status: 400 });
  }

  const apiKey = process.env.CHATBOT_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "CHATBOT_API_KEY is not set. Add it to `.env.local` and restart.",
      },
      { status: 500 },
    );
  }

  const model = process.env.GEMINI_MODEL ?? "gemini-1.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model,
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const systemPrompt =
    "You are a helpful farming assistant. Give practical, safe guidance. Ask 1-2 clarifying questions if needed. Use short steps and avoid unsafe pesticide instructions.";

  const payload = {
    contents: [
      {
        role: "user",
        parts: [{ text: `${systemPrompt}\n\nUser question: ${message}` }],
      },
    ],
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 650,
    },
  };

  const resp = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });

  const json = await resp.json().catch(() => null);
  const text = getGeminiText(json);

  if (!resp.ok) {
    const maybeError = json as { error?: { message?: unknown } } | null | undefined;
    const message =
      typeof maybeError?.error?.message === "string"
        ? maybeError.error.message
        : "Gemini request failed.";
    return NextResponse.json(
      { error: message },
      { status: 500 },
    );
  }

  return NextResponse.json({ text: text ?? "No answer returned." });
}

