const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

const toMeters = { mm: 0.001, cm: 0.01, m: 1, km: 1000, in: 0.0254, ft: 0.3048, yd: 0.9144, mi: 1609.344 };
async function main() {
  console.log("=== Length Converter ===");
  console.log("Units:", Object.keys(toMeters).join(", "), "(type 'q' to quit)");
  while (true) {
    const v = await ask("\nValue: ");
    if (v === "q") break;
    const from = (await ask("From unit: ")).toLowerCase();
    const to = (await ask("To unit: ")).toLowerCase();
    if (v.trim() === "" || isNaN(v) || !toMeters[from] || !toMeters[to]) { console.log("Invalid input."); continue; }
    console.log(`${v} ${from} = ${((parseFloat(v) * toMeters[from]) / toMeters[to]).toFixed(4)} ${to}`);
  }
  rl.close();
}
main();
