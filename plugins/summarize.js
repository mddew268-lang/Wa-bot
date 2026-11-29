module.exports = {
name: "summarize",
description: "AI Text Summarizer",

async execute(sock, msg, args) {
const text = args.join(" ").trim();

if (!text) {
  return "📚 DEW MD SUMMARIZER\n\nUsage:\n.summarize [Your long text]";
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
        instructions: "Summarize the user's text clearly. Use Sinhala if the text is Sinhala, otherwise use the same language. Include the main points.",
        input: text,
        max_output_tokens: 500
      })
    }
  );

  if (!response.ok) {
    console.error(await response.text());
    return "❌ Summarizer service error!";
  }

  const data = await response.json();

  const result = data.output
    ?.filter(item => item.type === "message")
    .flatMap(item => item.content || [])
    .filter(item => item.type === "output_text")
    .map(item => item.text)
    .join("\n");

  return result || "❌ Summary failed!";

} catch (error) {
  console.error(error);
  return "❌ Connection Error!";
}

}
};
