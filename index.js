const express = require("express");
const app = express();

app.get("/", (req, res) => {
res.send("👑 DEW MD V1.0 ONLINE!");
});

app.get("/status", (req, res) => {
res.json({
bot: "DEW MD",
version: "1.0.0",
status: "ONLINE"
});
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
console.log("👑 DEW MD SERVER STARTED!");
});
