const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

async function main() {
  console.log("=== Tip Calculator ===");
  const bill = parseFloat(await ask("Bill amount: "));
  const tip = parseFloat(await ask("Tip percent (e.g. 15): "));
  let people = parseInt(await ask("Split between how many people? ")) || 1;
  if (people < 1) people = 1;
  if (isNaN(bill) || isNaN(tip) || bill < 0 || tip < 0) { console.log("Invalid input."); return rl.close(); }
  const tipAmt = bill * tip / 100;
  const total = bill + tipAmt;
  console.log(`\nTip:        ${tipAmt.toFixed(2)}`);
  console.log(`Total:      ${total.toFixed(2)}`);
  console.log(`Per person: ${(total / people).toFixed(2)}`);
  rl.close();
}
main();
