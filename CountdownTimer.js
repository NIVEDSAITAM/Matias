const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function main() {
  console.log("=== Countdown Timer ===");
  let secs = parseInt(await ask("Seconds to count down: "));
  if (isNaN(secs) || secs < 1) { console.log("Enter a positive number."); return rl.close(); }
  while (secs > 0) {
    process.stdout.write(`\rTime left: ${String(secs).padStart(4)}s `);
    await sleep(1000);
    secs--;
  }
  console.log("\rTime's up!            \u0007");
  rl.close();
}
main();
