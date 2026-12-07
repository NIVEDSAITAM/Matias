const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

const contacts = [];
async function main() {
  console.log("=== Contact Book ===");
  while (true) {
    console.log("\n1) Add  2) Search  3) List all  4) Delete  5) Quit");
    const c = await ask("Choose: ");
    if (c === "1") {
      const name = await ask("Name: "), phone = await ask("Phone: ");
      contacts.push({ name, phone });
      console.log("Saved!");
    } else if (c === "2") {
      const q = (await ask("Search name: ")).toLowerCase();
      const found = contacts.filter((x) => x.name.toLowerCase().includes(q));
      console.log(found.length ? found.map((x) => `${x.name} - ${x.phone}`).join("\n") : "No matches.");
    } else if (c === "3") {
      console.log(contacts.length ? contacts.map((x, i) => `${i + 1}. ${x.name} - ${x.phone}`).join("\n") : "No contacts yet.");
    } else if (c === "4") {
      const i = parseInt(await ask("Contact number to delete: ")) - 1;
      console.log(contacts[i] ? `Deleted ${contacts.splice(i, 1)[0].name}.` : "Invalid number.");
    } else if (c === "5") break;
    else console.log("Invalid choice.");
  }
  rl.close();
}
main();
