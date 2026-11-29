module.exports = {
name: "pluginlist",
description: "Show available plugins",

async execute(sock, msg, args) {
return `
╭━━━━━━━━━━━━━━━━━━╮
👑 DEW MD
PLUGIN LIST
╰━━━━━━━━━━━━━━━━━━╯

🤖 AI
• ai
• ask
• translate
• summarize

🎮 FUN
• joke
• dice
• flip
• fact
• quote

🛠️ TOOLS
• ping
• alive
• info
• owner
• calc
• time
• date
• weather
• qr
• define

🔥 DEW MD V2.0
`;
}
};
