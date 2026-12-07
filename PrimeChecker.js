const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
}
async function main() {
  console.log("=== Prime Checker === (type 'q' to quit)");
  while (true) {
    const s = await ask("\nEnter a whole number: ");
    if (s === "q") break;
    const n = Number(s);
    if (s.trim() === "" || !Number.isInteger(n)) { console.log("Please enter a whole number."); continue; }
    console.log(isPrime(n) ? `${n} is prime.` : `${n} is not prime.`);
    const primes = [];
    for (let i = n + 1; primes.length < 3; i++) if (isPrime(i)) primes.push(i);
    console.log("Next 3 primes:", primes.join(", "));
  }
  rl.close();
}
main();
