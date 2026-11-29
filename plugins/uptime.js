module.exports = {
name: "uptime",
description: "Check bot uptime",

async execute(sock, msg, args) {
const seconds = Math.floor(process.uptime());

const days = Math.floor(seconds / 86400);
const hours = Math.floor((seconds % 86400) / 3600);
const minutes = Math.floor((seconds % 3600) / 60);
const secs = seconds % 60;

return `

╭━━━━━━━━━━━━━━━━━━╮
👑 DEW MD
UPTIME
╰━━━━━━━━━━━━━━━━━━╯

🟢 Status: ONLINE

⏳ Running Time:
${days} Days
${hours} Hours
${minutes} Minutes
${secs} Seconds

🔥 DEW MD V1.0
`;
}
};
