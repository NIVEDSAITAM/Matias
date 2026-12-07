const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

const questions = [
  { q: "What is the capital of Japan?", a: "tokyo" },
  { q: "How many continents are there?", a: "7" },
  { q: "Which planet is the Red Planet?", a: "mars" },
  { q: "What is 12 x 12?", a: "144" },
  { q: "Which language runs in web browsers?", a: "javascript" },
];
async function main() {
  console.log("=== Trivia Quiz ===\n");
  let score = 0;
  for (const [i, item] of questions.entries()) {
    const ans = (await ask(`Q${i + 1}. ${item.q} `)).trim().toLowerCase();
    if (ans === item.a) { score++; console.log("Correct!\n"); }
    else console.log(`Wrong. Answer: ${item.a}\n`);
  }
  console.log(`Final score: ${score}/${questions.length}`);
  rl.close();
}
main();
