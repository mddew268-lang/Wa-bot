module.exports = {
name: "help",
description: "Show help information",

async execute(sock, msg, args) {
return `
╭━━━━━━━━━━━━━━━━━━╮
👑 DEW MD
HELP MENU
╰━━━━━━━━━━━━━━━━━━╯

📌 COMMAND USAGE

.menu
.help
.ping
.alive
.info
.owner
.botinfo
.uptime
.support
.joke
.dice
.flip
.fact
.quote
.calc
.time
.date
.weather
.qr
.define

⚡ Prefix: .
👑 Developer: DEW
🤖 Version: 1.0

╰━━━ DEW MD ━━━╯
`;
}
};
