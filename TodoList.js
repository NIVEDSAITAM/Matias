const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

const todos = [];
function show() {
  if (!todos.length) return console.log("  (no tasks yet)");
  todos.forEach((t, i) => console.log(`  ${i + 1}. [${t.done ? "x" : " "}] ${t.text}`));
}
async function main() {
  console.log("=== To-Do List ===");
  while (true) {
    console.log("\n1) Add  2) Complete  3) Delete  4) Show  5) Quit");
    const c = await ask("Choose: ");
    if (c === "1") todos.push({ text: await ask("Task: "), done: false });
    else if (c === "2" || c === "3") {
      show();
      const i = parseInt(await ask("Task number: ")) - 1;
      if (!todos[i]) { console.log("Invalid number."); continue; }
      if (c === "2") todos[i].done = true; else todos.splice(i, 1);
    }
    else if (c === "4") show();
    else if (c === "5") break;
    else console.log("Invalid choice.");
  }
  rl.close();
}
main();
