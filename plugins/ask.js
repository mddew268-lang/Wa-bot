module.exports = {
name: "ask",
description: "Ask AI anything",

async execute(sock, msg, args) {
const question = args.join(" ").trim();

if (!question) {
  return "🤖 DEW MD AI\n\nUsage:\n.ask What is Artificial Intelligence?";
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
        instructions: "You are DEW MD AI. Answer questions accurately and clearly. Use Sinhala when the user asks in Sinhala and English when they ask in English.",
        input: question,
        max_output_tokens: 500
      })
    }
  );

  if (!response.ok) {
    console.error(await response.text());
    return "❌ AI Service Error!";
  }

  const data = await response.json();

  const answer = data.output
    ?.filter(item => item.type === "message")
    .flatMap(item => item.content || [])
    .filter(item => item.type === "output_text")
    .map(item => item.text)
    .join("\n");

  return answer || "❌ No answer received!";

} catch (error) {
  console.error(error);
  return "❌ AI Connection Failed!";
}

}
};
