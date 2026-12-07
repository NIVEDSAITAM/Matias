const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

const words = ["javascript", "programming", "keyboard", "developer", "function", "variable"];
async function main() {
  const word = words[Math.floor(Math.random() * words.length)];
  const guessed = new Set();
  let lives = 6;
  console.log("=== Hangman ===");
  while (lives > 0) {
    const shown = word.split("").map((c) => (guessed.has(c) ? c : "_")).join(" ");
    console.log(`\n${shown}   Lives: ${lives}   Guessed: ${[...guessed].join(",")}`);
    if (!shown.includes("_")) { console.log("You won!"); return rl.close(); }
    const g = (await ask("Guess a letter: ")).toLowerCase();
    if (!/^[a-z]$/.test(g) || guessed.has(g)) { console.log("Enter a new single letter."); continue; }
    guessed.add(g);
    if (!word.includes(g)) { lives--; console.log("Nope!"); }
  }
  console.log(`Game over! The word was "${word}".`);
  rl.close();
}
main();
