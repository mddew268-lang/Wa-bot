module.exports = {
name: "translate",
description: "AI Language Translator",

async execute(sock, msg, args) {
const text = args.join(" ").trim();

if (!text) {
  return "🌍 DEW MD TRANSLATOR\n\nUsage:\n.translate English to Sinhala: Hello";
}

if (!process.env.OPENAI_API_KEY) {
  return "❌ AI API Key not configured!";
}

try {
  const response = await fetch(
    "https://api.openai.com/v1/responses",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-6.2-astra",
        instructions: "You are a professional translator. Translate the user's text into the requested target language. Return only the translation.",
        input: text,
        max_output_tokens: 500
      })
    }
  );

  if (!response.ok) {
    console.error(await response.text());
    return "❌ Translation service error!";
  }

  const data = await response.json();

  const result = data.output
    ?.filter(item => item.type === "message")
    .flatMap(item => item.content || [])
    .filter(item => item.type === "output_text")
    .map(item => item.text)
    .join("\n");

  return result || "❌ Translation failed!";

} catch (error) {
  console.error(error);
  return "❌ Connection Error!";
}

}
};
