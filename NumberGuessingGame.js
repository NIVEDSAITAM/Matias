const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

async function main() {
  console.log("=== Number Guessing Game ===");
  let again = true;
  while (again) {
    const secret = Math.floor(Math.random() * 100) + 1;
    let tries = 0, won = false;
    console.log("I'm thinking of a number from 1 to 100.");
    while (!won) {
      const n = parseInt(await ask("Your guess: "));
      if (isNaN(n)) { console.log("Enter a number!"); continue; }
      tries++;
      if (n < secret) console.log("Too low!");
      else if (n > secret) console.log("Too high!");
      else { console.log(`Correct! You needed ${tries} tries.`); won = true; }
    }
    again = (await ask("Play again? (y/n): ")).toLowerCase() === "y";
  }
  rl.close();
}
main();
