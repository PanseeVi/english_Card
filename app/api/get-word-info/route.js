import { NextResponse } from "next/server";

// API to get word pronunciation, definitions, examples from Free Dictionary API
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const word = searchParams.get("word");

  if (!word) {
    return NextResponse.json(
      { error: "Word parameter required" },
      { status: 400 }
    );
  }

  try {
    // Using Free Dictionary API (no auth required)
    const res = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word.toLowerCase()}`
    );

    if (!res.ok) {
      return NextResponse.json(
        { error: "Word not found" },
        { status: 404 }
      );
    }

    const data = await res.json();
    const entry = data[0];

    // Extract relevant information
    const result = {
      word: entry.word,
      phonetic: entry.phonetic || "",
      phonetics: entry.phonetics || [],
      meanings: entry.meanings || [],
      examples: [],
    };

    // Extract examples from all meanings
    entry.meanings?.forEach((meaning) => {
      meaning.definitions?.forEach((def) => {
        if (def.example) {
          result.examples.push(def.example);
        }
      });
    });

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
