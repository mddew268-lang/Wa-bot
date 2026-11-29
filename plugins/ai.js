module.exports = {
name: "ai",
description: "AI Chat Assistant",

async execute(sock, msg, args) {
const question = args.join(" ").trim();

if (!question) {
  return "🤖 DEW MD AI\n\nUsage: .ai ඔයා කවුද?";
}

if (!process.env.OPENAI_API_KEY) {
  return "❌ AI API Key is not configured!";
}

try {
  const response = await fetch(
    "https://api.openai.com/v1/responses",
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },

      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-6.2-astra",
        instructions:
          "You are DEW MD AI. Answer helpfully in Sinhala or English depending on the user's language. Keep answers clear and friendly.",
        input: question,
        max_output_tokens: 500
      })
    }
  );

  if (!response.ok) {
    console.error("AI API Error:", await response.text());
    return "❌ AI Service Error. Try again later.";
  }

  const data = await response.json();

  const answer = data.output
    ?.filter(item => item.type === "message")
    .flatMap(item => item.content || [])
    .filter(item => item.type === "output_text")
    .map(item => item.text)
    .join("\n");

  return answer || "❌ No AI response received.";

} catch (error) {
  console.error("AI Error:", error);
  return "❌ AI Connection Failed!";
}

}
};
