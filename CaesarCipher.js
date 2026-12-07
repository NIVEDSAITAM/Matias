const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

function shift(text, n) {
  return text.replace(/[a-z]/gi, (ch) => {
    const base = ch <= "Z" ? 65 : 97;
    return String.fromCharCode(((ch.charCodeAt(0) - base + n + 26) % 26) + base);
  });
}
async function main() {
  console.log("=== Caesar Cipher === (type 'q' at mode prompt to quit)");
  while (true) {
    const mode = (await ask("\nEncrypt or decrypt? (e/d/q): ")).toLowerCase();
    if (mode === "q") break;
    if (mode !== "e" && mode !== "d") { console.log("Choose e or d."); continue; }
    const text = await ask("Message: ");
    const key = (parseInt(await ask("Shift (1-25): ")) || 3) % 26;
    console.log("Result:", shift(text, mode === "e" ? key : -key));
  }
  rl.close();
}
main();
