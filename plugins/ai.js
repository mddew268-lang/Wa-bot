module.exports = {
  name: "ai",
  description: "DEW MD AI Chat Assistant",

  async execute(sock, msg, args) {
    const question = args.join(" ").trim();

    if (!question) {
      return "🤖 DEW MD AI\n\nUsage: .ai ඔයා කවුද?";
    }

    if (!process.env.GROQ_API_KEY) {
      return "❌ Groq API Key is not configured!";
    }

    try {
      const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
          },
          body: JSON.stringify({
            model: process.env.GROQ_MODEL || "openai/gpt-oss-20b",
            messages: [
              {
                role: "system",
                content:
                  "You are DEW MD AI. Answer helpfully in Sinhala or English depending on the user's language. Keep answers clear and friendly."
              },
              {
                role: "user",
                content: question
              }
            ],
            max_tokens: 500,
            temperature: 0.7
          })
        }
      );

      if (!response.ok) {
        console.error("Groq API Error:", await response.text());
        return "❌ AI Service Error. Try again later.";
      }

      const data = await response.json();

      const answer = data.choices?.[0]?.message?.content;

      return answer || "❌ No AI response received.";

    } catch (error) {
      console.error("AI Error:", error);
      return "❌ AI Connection Failed!";
    }
  }
};
