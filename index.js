require("dotenv").config();

const express = require("express");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const app = express();

const BOT_NAME = "DEW MD";
const PREFIX = ".";
const PORT = process.env.PORT || 3000;

// =================================
// EXPRESS CONFIGURATION
// =================================

app.use(express.json({
  verify: (req, res, buf) => {
    req.rawBody = Buffer.from(buf);
  }
}));

// =================================
// PLUGIN SYSTEM
// =================================

const plugins = new Map();
const pluginFolder = path.join(__dirname, "plugins");

function loadPlugins() {
  plugins.clear();

  if (!fs.existsSync(pluginFolder)) {
    fs.mkdirSync(pluginFolder, { recursive: true });
  }

  const files = fs.readdirSync(pluginFolder)
    .filter(file => file.endsWith(".js"));

  for (const file of files) {
    try {
      const filePath = path.join(pluginFolder, file);

      delete require.cache[require.resolve(filePath)];

      const plugin = require(filePath);

      if (plugin.name && typeof plugin.execute === "function") {
        plugins.set(plugin.name.toLowerCase(), plugin);
        console.log(`✅ Plugin Loaded: ${plugin.name}`);
      }

    } catch (error) {
      console.error(`❌ Plugin Error: ${file}`, error);
    }
  }

  console.log(`👑 Total Plugins: ${plugins.size}`);
}

loadPlugins();

// =================================
// HOME ROUTE
// =================================

app.get("/", (req, res) => {
  res.send(`<h1>👑 ${BOT_NAME}</h1>
  <h2>V1.0 ONLINE</h2>
  <p>WhatsApp Bot Server Running!</p>`);
});

// =================================
// STATUS ROUTE
// =================================

app.get("/status", (req, res) => {
  res.json({
    bot: BOT_NAME,
    version: "1.0.0",
    status: "ONLINE",
    plugins: plugins.size,
    commands: [...plugins.keys()]
  });
});

// =================================
// WEBHOOK VERIFICATION
// =================================

app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (
    mode === "subscribe" &&
    token === process.env.VERIFY_TOKEN
  ) {
    return res.status(200).send(challenge);
  }

  return res.sendStatus(403);
});

// =================================
// SIGNATURE VERIFICATION
// =================================

function verifySignature(req) {
  const secret = process.env.APP_SECRET;
  const signature = req.headers["x-hub-signature-256"];

  if (!secret || !signature || !req.rawBody) {
    return false;
  }

  const expected =
    "sha256=" +
    crypto.createHmac("sha256", secret)
      .update(req.rawBody)
      .digest("hex");

  const receivedBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);

  return (
    receivedBuffer.length === expectedBuffer.length &&
    crypto.timingSafeEqual(receivedBuffer, expectedBuffer)
  );
}

// =================================
// WHATSAPP API
// =================================

function getWhatsAppURL() {
  const version = process.env.GRAPH_VERSION || "v26.0";

  return `https://graph.facebook.com/${version}/${process.env.PHONE_NUMBER_ID}/messages`;
}

// =================================
// SEND TEXT MESSAGE
// =================================

async function sendMessage(to, message) {
  if (!process.env.ACCESS_TOKEN || !process.env.PHONE_NUMBER_ID) {
    console.error("WhatsApp credentials missing!");
    return;
  }

  const response = await fetch(getWhatsAppURL(), {
    method: "POST",

    headers: {
      Authorization: `Bearer ${process.env.ACCESS_TOKEN}`,
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to,
      type: "text",
      text: {
        body: message
      }
    })
  });

  if (!response.ok) {
    console.error("WhatsApp API Error:", await response.text());
  }
}

// =================================
// SEND IMAGE MESSAGE
// =================================

async function sendImage(to, imageUrl, caption = "") {
  if (!process.env.ACCESS_TOKEN || !process.env.PHONE_NUMBER_ID) {
    console.error("WhatsApp credentials missing!");
    return;
  }

  const response = await fetch(getWhatsAppURL(), {
    method: "POST",

    headers: {
      Authorization: `Bearer ${process.env.ACCESS_TOKEN}`,
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to,
      type: "image",
      image: {
        link: imageUrl,
        caption
      }
    })
  });

  if (!response.ok) {
    console.error("WhatsApp Image Error:", await response.text());
  }
}

// =================================
// PLUGIN EXECUTION
// =================================

async function runPlugin(command, msg, args) {
  const plugin = plugins.get(command.toLowerCase());

  if (!plugin) {
    return null;
  }

  try {
    return await plugin.execute(null, msg, args);

  } catch (error) {
    console.error(`Plugin Error (${command}):`, error);
    return "❌ Command Error!";
  }
}

// =================================
// MESSAGE HANDLER
// =================================

async function handleMessage(msg) {
  if (!msg || msg.type !== "text") {
    return;
  }

  const from = msg.from;
  const text = msg.text?.body?.trim();

  if (!from || !text || !text.startsWith(PREFIX)) {
    return;
  }

  const parts = text
    .slice(PREFIX.length)
    .trim()
    .split(/\s+/);

  const command = parts.shift()?.toLowerCase();

  if (!command) return;

  const args = parts;

  const reply = await runPlugin(command, msg, args);

  if (!reply) return;

  // Image response
  if (typeof reply === "object" && reply.type === "image") {
    await sendImage(
      from,
      reply.url,
      reply.caption || ""
    );
  } else {
    // Text response
    await sendMessage(from, String(reply));
  }
}

// =================================
// WHATSAPP WEBHOOK
// =================================

app.post("/webhook", async (req, res) => {
  if (!verifySignature(req)) {
    return res.sendStatus(401);
  }

  res.sendStatus(200);

  try {
    const entries = req.body.entry || [];

    for (const entry of entries) {
      for (const change of entry.changes || []) {
        const value = change.value || {};
        const messages = value.messages || [];

        for (const msg of messages) {
          await handleMessage(msg);
        }
      }
    }

  } catch (error) {
    console.error("Webhook Error:", error);
  }
});

// =================================
// ERROR HANDLER
// =================================

app.use((err, req, res, next) => {
  console.error("Server Error:", err);
  res.status(500).send("Internal Server Error");
});

// =================================
// START SERVER
// =================================

app.listen(PORT, () => {
  console.log(`
👑 =========================
${BOT_NAME} V1.0 PINK EDITION
SERVER ONLINE
👑 =========================

Prefix: ${PREFIX}
Plugins: ${plugins.size}
Port: ${PORT}

🔥 DEW MD STARTED!
`);
});
