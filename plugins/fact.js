const facts = [
"Octopuses have three hearts. 🐙",
"Honey can remain edible for thousands of years. 🍯",
"A group of flamingos is called a flamboyance. 🦩",
"Bananas are berries in botanical terms. 🍌",
"Sharks existed before trees. 🦈"
];

module.exports = {
name: "fact",
description: "Random facts",

async execute(sock, msg, args) {
const fact = facts[
Math.floor(Math.random() * facts.length)
];

return `🧠 DID YOU KNOW?\n\n${fact}\n\n👑 DEW MD`;

}
};
