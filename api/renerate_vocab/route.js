import { NextResponse } from "next/server";

export async function POST(req) {
  const { word } = await req.json();

  let meaning = "No meaning found";
  let source = "unknown";

  try {
    // First, try Free Dictionary API
    const dictRes = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word.toLowerCase()}`
    );

    if (dictRes.ok) {
      const dictData = await dictRes.json();
      if (dictData[0]?.meanings?.[0]?.definitions?.[0]) {
        const def = dictData[0].meanings[0].definitions[0];
        meaning = `${def.definition}${
          def.example ? ` Example: ${def.example}` : ""
        }`;
        source = "dictionary";
      }
    }
  } catch (error) {
    console.error("Dictionary API error:", error);
  }

  // Try to enhance with HF AI if available
  if (process.env.HF_API_KEY) {
    try {
      const prompt = `Give a concise Vietnamese explanation for this English word: "${word}". Keep it brief (one sentence).`;

      const aiRes = await fetch(
        "https://api-inference.huggingface.co/models/google/flan-t5-base",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.HF_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ inputs: prompt }),
        }
      );

      if (aiRes.ok) {
        const aiData = await aiRes.json();
        if (aiData[0]?.generated_text) {
          meaning = `${meaning}\n\nVietnamese: ${aiData[0].generated_text}`;
          source = "dictionary+ai";
        }
      }
    } catch (error) {
      console.error("HF API error:", error);
    }
  }

  return NextResponse.json({
    word,
    meaning,
    source,
  });
}
