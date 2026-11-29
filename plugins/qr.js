module.exports = {
name: "qr",
description: "Generate QR code",

async execute(sock, msg, args) {
const text = args.join(" ").trim();

if (!text) {
  return "📱 Usage: .qr Hello DEW MD";
}

const url = new URL("https://api.qrserver.com/v1/create-qr-code/");

url.searchParams.set("size", "300x300");
url.searchParams.set("data", text);

return `📱 QR Code:\n${url.toString()}`;

}
};
