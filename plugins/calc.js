module.exports = {
name: "calc",
description: "Calculator",

async execute(sock, msg, args) {
const expression = args.join("");

if (!/^[0-9+\-*/().% ]+$/.test(expression)) {
  return "❌ Usage: .calc 10+20";
}

try {
  const result = Function(
    '"use strict"; return (' + expression + ')'
  )();

  if (!Number.isFinite(result)) {
    return "❌ Invalid calculation!";
  }

  return `🧮 DEW MD CALCULATOR\n\n${expression} = ${result}`;
} catch {
  return "❌ Calculation Error!";
}

}
};
