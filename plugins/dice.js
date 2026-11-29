module.exports = {
name: "dice",
description: "Roll a dice",

async execute(sock, msg, args) {
const result = Math.floor(Math.random() * 6) + 1;

return `🎲 DEW MD DICE\n\nYour Number: ${result}`;

}
};
