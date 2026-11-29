module.exports = {
name: "define",
description: "Find word meanings",

async execute(sock, msg, args) {
const word = args.join(" ").trim();

if (!word) {
  return "📚 Usage: .define computer";
}

try {
  const url =
    `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`;

  const response = await fetch(url);

  if (!response.ok) {
    return "❌ Word not found!";
  }

  const data = await response.json();

  const meaning =
    data[0]?.meanings?.[0]?.definitions?.[0]?.definition;

  if (!meaning) return "❌ Meaning unavailable!";

  return `

📚 DEW MD DICTIONARY

🔤 Word: ${word}

📖 Meaning:
${meaning}

👑 Powered by DEW MD
`;
} catch (error) {
console.error(error);
return "❌ Dictionary Error!";
}
}
};
