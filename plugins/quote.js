const quotes = [
"Great things take time. 🌟",
"Never stop learning. 📚",
"Small steps lead to big achievements. 🚀",
"Believe in your ability to improve. 💪",
"Every day is a new opportunity. ✨"
];

module.exports = {
name: "quote",
description: "Motivational quotes",

async execute(sock, msg, args) {
const quote = quotes[
Math.floor(Math.random() * quotes.length)
];

return `✨ DAILY QUOTE\n\n${quote}\n\n👑 DEW MD`;

}
};
