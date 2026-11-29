module.exports = {
name: "date",
description: "Sri Lanka date",

async execute(sock, msg, args) {
const date = new Date().toLocaleDateString(
"en-LK",
{
timeZone: "Asia/Colombo",
weekday: "long",
year: "numeric",
month: "long",
day: "numeric"
}
);

return `📅 TODAY\n\n🇱🇰 ${date}`;

}
};
