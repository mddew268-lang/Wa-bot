module.exports = {
name: "flip",
description: "Flip a coin",

async execute(sock, msg, args) {
const result = Math.random() < 0.5
? "HEADS 🪙"
: "TAILS 🪙";

return `👑 DEW MD COIN FLIP\n\nResult: ${result}`;

}
};
