const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

async function main() {
  console.log("=== Dice Roller === (type 'q' to quit)");
  while (true) {
    const count = await ask("\nHow many dice? ");
    if (count === "q") break;
    const sides = parseInt(await ask("Sides per die (default 6): ")) || 6;
    if (sides < 2) { console.log("A die needs at least 2 sides."); continue; }
    const n = parseInt(count);
    if (!(n > 0)) { console.log("Enter a positive number."); continue; }
    const rolls = Array.from({ length: n }, () => Math.floor(Math.random() * sides) + 1);
    console.log("Rolls:", rolls.join(", "));
    console.log("Total:", rolls.reduce((a, b) => a + b, 0));
  }
  rl.close();
}
main();
