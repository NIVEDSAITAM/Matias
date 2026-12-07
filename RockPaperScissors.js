const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

async function main() {
  const choices = ["rock", "paper", "scissors"];
  const score = { you: 0, cpu: 0, ties: 0 };
  console.log("=== Rock Paper Scissors === (type 'q' to quit)");
  while (true) {
    const you = (await ask("Rock, paper or scissors? ")).toLowerCase();
    if (you === "q") break;
    if (!choices.includes(you)) { console.log("Invalid choice."); continue; }
    const cpu = choices[Math.floor(Math.random() * 3)];
    console.log("Computer chose:", cpu);
    if (you === cpu) { score.ties++; console.log("Tie!"); }
    else if ((you === "rock" && cpu === "scissors") || (you === "paper" && cpu === "rock") || (you === "scissors" && cpu === "paper")) { score.you++; console.log("You win!"); }
    else { score.cpu++; console.log("You lose!"); }
    console.log(`Score -> You: ${score.you} | CPU: ${score.cpu} | Ties: ${score.ties}\n`);
  }
  rl.close();
}
main();
