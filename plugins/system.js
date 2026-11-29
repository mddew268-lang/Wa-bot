module.exports = {
name: "system",
description: "Show system information",

async execute(sock, msg, args) {
const os = require("os");

return `

╭━━━━━━━━━━━━━━━━━━╮
👑 DEW MD
SYSTEM INFO
╰━━━━━━━━━━━━━━━━━━╯

💻 OS: ${os.platform()}
⚙️ Architecture: ${os.arch()}
🟢 Node.js: ${process.version}
⏳ Uptime: ${Math.floor(process.uptime())} Seconds

👑 Developer: DEW
⚡ Version: 1.0
`;
}
};
