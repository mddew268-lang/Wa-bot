const jokes = [
"Why do programmers prefer dark mode? Because light attracts bugs! 😂",
"Why was the computer cold? It left its Windows open! 🤣",
"Why did the phone go to school? To become smarter! 📱"
];

module.exports = {
name: "joke",
description: "Random jokes",

async execute(sock, msg, args) {
return jokes[Math.floor(Math.random() * jokes.length)];
}
};
