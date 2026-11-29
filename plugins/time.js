module.exports = {
name: "time",
description: "Current Sri Lanka time",

async execute(sock, msg, args) {
const time = new Date().toLocaleString(
"en-US",
{
timeZone: "Asia/Colombo",
hour12: true
}
);

return `

👑 DEW MD TIME

🇱🇰 Sri Lanka Time:
⏰ ${time}

🔥 Powered by DEW MD
`;
}
};
