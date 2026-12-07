const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

async function main() {
  console.log("=== BMI Calculator ===");
  const kg = parseFloat(await ask("Weight in kg: "));
  const cm = parseFloat(await ask("Height in cm: "));
  if (!(kg > 0) || !(cm > 0)) { console.log("Invalid input."); return rl.close(); }
  const bmi = kg / ((cm / 100) ** 2);
  const cat = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : bmi < 30 ? "Overweight" : "Obese";
  console.log(`\nYour BMI is ${bmi.toFixed(1)} (${cat})`);
  rl.close();
}
main();
