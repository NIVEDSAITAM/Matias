const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

async function main() {
  console.log("=== Palindrome Checker === (empty line to quit)");
  while (true) {
    const text = await ask("\nEnter a word or phrase: ");
    if (!text) break;
    const clean = text.toLowerCase().replace(/[^a-z0-9]/g, "");
    const isPal = clean === clean.split("").reverse().join("");
    console.log(isPal ? "Yes, it's a palindrome!" : "No, it's not a palindrome.");
  }
  rl.close();
}
main();
