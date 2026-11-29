module.exports = {
name: "runtime",
description: "Show runtime information",

async execute(sock, msg, args) {
return `
╭━━━━━━━━━━━━━━━━━━╮
👑 DEW MD
RUNTIME
╰━━━━━━━━━━━━━━━━━━╯

🟢 Status: RUNNING
⚙️ Node.js: ${process.version}
💻 Platform: ${process.platform}
⏳ Uptime: ${Math.floor(process.uptime())} Seconds

👑 Developer: DEW
⚡ Version: 1.0
`;
}
};
