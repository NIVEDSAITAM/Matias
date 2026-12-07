const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

async function main() {
  console.log("=== Word Counter === (empty line to quit)");
  while (true) {
    const text = await ask("\nPaste or type text: ");
    if (!text.trim()) break;
    const words = text.trim().split(/\s+/);
    const freq = {};
    words.forEach((w) => { const k = w.toLowerCase().replace(/[^\w']/g, ""); if (k) freq[k] = (freq[k] || 0) + 1; });
    const top = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 5);
    console.log(`Words: ${words.length} | Characters: ${text.length} | Unique words: ${Object.keys(freq).length}`);
    console.log("Top words:");
    top.forEach(([w, n]) => console.log(`  ${w}: ${n}`));
  }
  rl.close();
}
main();
