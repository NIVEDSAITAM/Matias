const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

async function main() {
  console.log("=== Calculator === (type 'q' to quit)");
  while (true) {
    const a = await ask("First number: ");
    if (a === "q") break;
    const op = await ask("Operator (+ - * / ^ %): ");
    const b = await ask("Second number: ");
    const x = parseFloat(a), y = parseFloat(b);
    if (isNaN(x) || isNaN(y)) { console.log("Please enter valid numbers.\n"); continue; }
    const ops = { "+": x + y, "-": x - y, "*": x * y, "/": y === 0 ? "Cannot divide by zero" : x / y, "^": x ** y, "%": x % y };
    console.log("Result:", ops[op] ?? "Unknown operator", "\n");
  }
  rl.close();
}
main();
