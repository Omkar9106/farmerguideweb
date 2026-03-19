import { NextResponse } from "next/server";

type GeminiPart = { text?: string };
type GeminiResponse = {
  candidates?: Array<{
    content?: {
      parts?: Array<GeminiPart | null> | null;
    } | null;
  }>;
};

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
  const apiKey = process.env.CHATBOT_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "CHATBOT_API_KEY not set in `.env.local`." },
      { status: 500 },
    );
  }

  const form = await req.formData().catch(() => null);
  if (!form) {
    return NextResponse.json(
      { error: "Invalid form data." },
      { status: 400 },
    );
  }

  const image = form.get("image") as File | null;
  const prompt = String(form.get("prompt") ?? "").trim();
  if (!image) {
    return NextResponse.json(
      { error: "Missing `image` field." },
      { status: 400 },
    );
  }

  const arrayBuffer = await image.arrayBuffer();
  const base64 = Buffer.from(arrayBuffer).toString("base64");
  const mimeType = image.type || "image/jpeg";

  const model = process.env.GEMINI_MODEL ?? "gemini-1.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model,
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const systemPrompt =
    "You are an expert agricultural advisor. Analyze crop health from an image. Provide likely issues and actionable next steps. Be clear about uncertainty.";

  const text = prompt || "Diagnose the crop problem and suggest safe next steps.";

  const payload = {
    contents: [
      {
        role: "user",
        parts: [
          { text: `${systemPrompt}\n\nTask: ${text}` },
          {
            inlineData: {
              mimeType,
              data: base64,
            },
          },
        ],
      },
    ],
    generationConfig: {
      temperature: 0.3,
      maxOutputTokens: 800,
    },
  };

  const resp = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });

  const json = await resp.json().catch(() => null);
  const out = getGeminiText(json);

  if (!resp.ok) {
    const maybeError = json as { error?: { message?: unknown } } | null | undefined;
    const message =
      typeof maybeError?.error?.message === "string"
        ? maybeError.error.message
        : "Gemini request failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }

  return NextResponse.json({ text: out ?? "No analysis returned." });
}

