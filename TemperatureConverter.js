const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

async function main() {
  console.log("=== Temperature Converter ===");
  while (true) {
    const v = parseFloat(await ask("\nTemperature value (or 'q'): "));
    if (isNaN(v)) break;
    const u = (await ask("Unit (C, F, K): ")).toUpperCase();
    let c;
    if (u === "C") c = v; else if (u === "F") c = (v - 32) * 5 / 9; else if (u === "K") c = v - 273.15;
    else { console.log("Unknown unit."); continue; }
    console.log(`Celsius:    ${c.toFixed(2)}`);
    console.log(`Fahrenheit: ${(c * 9 / 5 + 32).toFixed(2)}`);
    console.log(`Kelvin:     ${(c + 273.15).toFixed(2)}`);
  }
  rl.close();
}
main();
