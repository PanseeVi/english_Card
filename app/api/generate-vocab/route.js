import { NextResponse } from "next/server";

export async function POST(req) {
  const { word } = await req.json();

  try {
    // First, get definition from Free Dictionary API (no auth needed)
    let dictMeaning = "No meaning found";
    let dictExample = "";
    
    try {
      const dictRes = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${word.toLowerCase()}`
      );
      
      if (dictRes.ok) {
        const dictData = await dictRes.json();
        const entry = dictData[0];
        
        // Extract first definition
        if (entry.meanings && entry.meanings[0]?.definitions?.[0]) {
          const def = entry.meanings[0].definitions[0];
          dictMeaning = `${def.definition}${def.example ? `\nExample: ${def.example}` : ""}`;
        }
      }
    } catch (dictError) {
      console.log("Dictionary API error, trying AI fallback");
    }

    // Try to get AI enhancement if HF API Key exists
    let aiMeaning = dictMeaning;
    
    if (process.env.HF_API_KEY) {
      const prompt = `Provide a clear Vietnamese definition and one example for: ${word}
Format the response as:
Định nghĩa: [meaning in Vietnamese]
Ví dụ: [example sentence]`;

      try {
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
            aiMeaning = aiData[0].generated_text;
          }
        }
      } catch (aiError) {
        console.log("AI enhancement failed, using dictionary meaning");
      }
    }

    return NextResponse.json({
      word,
      meaning: aiMeaning || dictMeaning,
      source: "dictionary+ai"
    });
  } catch (error) {
    return NextResponse.json(
      { 
        error: error.message,
        word,
        meaning: "Unable to fetch meaning"
      }, 
      { status: 500 }
    );
  }
}
