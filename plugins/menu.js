module.exports = {
  name: "menu",
  description: "Show all bot commands",

  async execute(sock, msg, args) {

    return {
      type: "image",

      url: "https://i.ibb.co/Z0Qcm9N/DEW-MD-MENU-Banner.png",

      caption: `
╭━━━━━━━━━━━━━━━━━━╮
👑 DEW MD 👑
💗 V1.0 PINK EDITION
╰━━━━━━━━━━━━━━━━━━╯

👤 USER COMMANDS

➤ .menu
➤ .help
➤ .ping
➤ .alive
➤ .info
➤ .owner

🤖 AI COMMANDS

➤ .ai
➤ .ask
➤ .translate
➤ .summarize

🎮 FUN COMMANDS

➤ .joke
➤ .dice
➤ .flip
➤ .fact
➤ .quote

🛠️ TOOLS

➤ .calc
➤ .qr
➤ .weather
➤ .time
➤ .date

🎨 MEDIA

➤ .sticker
➤ .toimg

╭━━━━━━━━━━━━━━━━━━╮
⚙️ SETTINGS & AUTO FEATURES
╰━━━━━━━━━━━━━━━━━━╯

➤ .autoreply on/off
➤ .autoai on/off
➤ .autovoice on/off (Coming Soon)
➤ .autosticker on/off (Coming Soon)
➤ .autoreact on/off (Coming Soon)

╭━━━━━━━━━━━━━━━━━━╮
🔥 POWERED BY DEW MD
💗 PINK EDITION
╰━━━━━━━━━━━━━━━━━━╯
`
    };
  }
};
