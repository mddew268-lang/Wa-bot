module.exports = {
  name: "alive",
  description: "Check bot status",

  async execute(sock, msg, args) {

    return {
      type: "image",

      url: "https://i.ibb.co/0pyjgkcW/DEW-MD-ALIVE-Banner.png",

      caption: `
╭━━━━━━━━━━━━━━━━━━╮
👑 DEW MD
💗 V1.0 PINK EDITION
╰━━━━━━━━━━━━━━━━━━╯

✅ BOT STATUS: ONLINE

🤖 Name: DEW MD
📦 Version: 1.0.0
⚡ Status: Running
👑 Owner: DEW

🔥 Thanks for using DEW MD!
💗 DEW MD PINK EDITION
`
    };
  }
};
