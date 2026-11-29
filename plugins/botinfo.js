module.exports = {
  name: "botinfo",
  description: "Show bot information",

  async execute(sock, msg, args) {
    return `
╭━━━━━━━━━━━━━━━━━━╮
       👑 DEW MD
╰━━━━━━━━━━━━━━━━━━╯

🤖 Bot Name: DEW MD
⚡ Version: 2.0
📡 Platform: WhatsApp Cloud API
🟢 Status: Online
👑 Developer: DEW

🔥 Thank you for using DEW MD!
`;
  }
};
