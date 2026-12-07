const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

async function main() {
  console.log("=== Password Generator ===");
  let len = parseInt(await ask("Length (default 12): ")) || 12;
  if (len < 1 || len > 128) { console.log("Length must be 1-128; using 12."); len = 12; }
  const sets = [];
  if ((await ask("Include uppercase? (y/n): ")) !== "n") sets.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
  if ((await ask("Include lowercase? (y/n): ")) !== "n") sets.push("abcdefghijklmnopqrstuvwxyz");
  if ((await ask("Include numbers? (y/n): ")) !== "n") sets.push("0123456789");
  if ((await ask("Include symbols? (y/n): ")) !== "n") sets.push("!@#$%^&*()-_=+");
  if (!sets.length) { console.log("Pick at least one set."); return rl.close(); }
  const all = sets.join("");
  const crypto = require("crypto");
  let pw = "";
  for (let i = 0; i < len; i++) pw += all[crypto.randomInt(all.length)];
  console.log("\nYour password:", pw);
  rl.close();
}
main();
