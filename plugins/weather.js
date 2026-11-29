module.exports = {
name: "weather",
description: "Weather information",

async execute(sock, msg, args) {
const city = args.join(" ").trim();

if (!city) {
  return "🌤️ Usage: .weather Colombo";
}

try {
  const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;

  const response = await fetch(url);

  if (!response.ok) {
    return "❌ Weather service unavailable!";
  }

  const data = await response.json();
  const current = data.current_condition?.[0];

  if (!current) return "❌ City not found!";

  return `

🌤️ DEW MD WEATHER

📍 City: ${city}
🌡️ Temperature: ${current.temp_C}°C
🤗 Feels Like: ${current.FeelsLikeC}°C
💧 Humidity: ${current.humidity}%
🌬️ Wind: ${current.windspeedKmph} km/h
☁️ Weather: ${current.weatherDesc?.[0]?.value}

👑 Powered by DEW MD
`;
} catch (error) {
console.error(error);
return "❌ Weather Error!";
}
}
};
