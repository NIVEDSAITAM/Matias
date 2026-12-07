const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

const board = Array(9).fill(" ");
const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function draw() {
  console.log(`\n ${board[0]} | ${board[1]} | ${board[2]}\n---+---+---\n ${board[3]} | ${board[4]} | ${board[5]}\n---+---+---\n ${board[6]} | ${board[7]} | ${board[8]}\n`);
}
const winner = () => { for (const [a, b, c] of lines) if (board[a] !== " " && board[a] === board[b] && board[a] === board[c]) return board[a]; return null; };
async function main() {
  console.log("=== Tic Tac Toe === Positions are 1-9, left to right, top to bottom.");
  let player = "X";
  while (true) {
    draw();
    const pos = parseInt(await ask(`Player ${player}, choose 1-9: `)) - 1;
    if (!(pos >= 0 && pos < 9) || board[pos] !== " ") { console.log("Invalid move."); continue; }
    board[pos] = player;
    if (winner()) { draw(); console.log(`Player ${player} wins!`); break; }
    if (!board.includes(" ")) { draw(); console.log("It's a draw!"); break; }
    player = player === "X" ? "O" : "X";
  }
  rl.close();
}
main();
