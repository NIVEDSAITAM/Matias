'use strict';
/**
 * Attendance Lexical Analyzer (DFA-based)
 * Record format : DATE, STUDENTID, STATUS
 *   DATE        : YYYY-MM-DD   (must be a real calendar date)
 *   STUDENTID   : STU-YYYY-NNN
 *   STATUS      : PRESENT | LATE | ABSENT | EXCUSED
 *
 * Run:  node attendance.js          (interactive)
 *       node attendance.js --test   (built-in tests)
 */
const readline = require('readline');

/* STEP 1: Alphabet classes (DIGIT and SPACE stand for many characters) */
const DIGIT = 'DIGIT';
const SPACE = 'SPACE';
const STATUSES = ['PRESENT', 'LATE', 'ABSENT', 'EXCUSED'];

/* STEP 2: DFA data structures
 *   T[state][symbol] = nextState   (transition table)
 *   TOKEN[state]     = token the state belongs to
 *   ACCEPT           = accepting (final) states
 * A missing entry is a dead state: the input is rejected. */
const T = {};
const TOKEN = {};
const ACCEPT = new Set();
const START = 'q0';

function edge(from, symbol, to, token) {
  (T[from] = T[from] || {})[symbol] = to;
  TOKEN[to] = token;
}

// chain of states reading the exact characters of `text`
function literal(from, text, name, token) {
  let cur = from;
  [...text].forEach((ch, i) => {
    const nxt = `${name}${i + 1}`;
    edge(cur, ch, nxt, token);
    cur = nxt;
  });
  return cur;
}

// chain of states reading exactly n digits
function digits(from, n, name, token) {
  let cur = from;
  for (let i = 1; i <= n; i++) {
    const nxt = `${name}${i}`;
    edge(cur, DIGIT, nxt, token);
    cur = nxt;
  }
  return cur;
}

/* STEP 3: Build the DFA */
// DATE -> D D D D - D D - D D
let s = digits(START, 4, 'DY', 'DATE');
s = literal(s, '-', 'DS1', 'DATE');
s = digits(s, 2, 'DM', 'DATE');
s = literal(s, '-', 'DS2', 'DATE');
s = digits(s, 2, 'DD', 'DATE');

// "," followed by optional spaces
const AFTER_COMMA_1 = literal(s, ',', 'COMMA1_', 'SEP');
edge(AFTER_COMMA_1, SPACE, AFTER_COMMA_1, 'SEP');

// STUDENTID -> S T U - D D D D - D D D
s = literal(AFTER_COMMA_1, 'STU-', 'IP', 'STUDENTID');
s = digits(s, 4, 'IY', 'STUDENTID');
s = literal(s, '-', 'IS', 'STUDENTID');
s = digits(s, 3, 'IN', 'STUDENTID');

// "," followed by optional spaces
const AFTER_COMMA_2 = literal(s, ',', 'COMMA2_', 'SEP');
edge(AFTER_COMMA_2, SPACE, AFTER_COMMA_2, 'SEP');

// STATUS -> one chain per allowed word; last state of each is ACCEPTING
for (const word of STATUSES) {
  ACCEPT.add(literal(AFTER_COMMA_2, word, `ST_${word}_`, 'STATUS'));
}

/* STEP 4: DFA helpers */
function step(state, ch) {
  const row = T[state] || {};
  if (row[ch] !== undefined) return row[ch];
  if (/[0-9]/.test(ch) && row[DIGIT] !== undefined) return row[DIGIT];
  if (ch === ' ' && row[SPACE] !== undefined) return row[SPACE];
  return null; // dead state
}

function fieldOf(state) {
  if (state === START) return 'DATE';
  if (state === AFTER_COMMA_1) return 'STUDENTID';
  if (state === AFTER_COMMA_2) return 'STATUS';
  return TOKEN[state];
}

function expected(state) {
  const keys = Object.keys(T[state] || {});
  if (keys.length === 0) return 'end of the record';
  let msg = keys
    .map((k) => (k === DIGIT ? 'a digit (0-9)' : k === SPACE ? 'a space' : `'${k}'`))
    .join(' or ');
  if (fieldOf(state) === 'STATUS') msg += `. Valid statuses: ${STATUSES.join(', ')}`;
  return msg;
}

/* STEP 5: Date validation (semantic check after the DFA accepts) */
function isLeap(y) {
  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
}
function daysInMonth(y, m) {
  return [31, isLeap(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
}
function validateDate(text) {
  const [y, m, d] = text.split('-').map(Number);
  if (y < 1) return { position: 0, length: 4, message: 'Year must be 0001 or later.' };
  if (m < 1 || m > 12)
    return { position: 5, length: 2, message: `Month ${text.slice(5, 7)} is invalid (must be 01-12).` };
  const max = daysInMonth(y, m);
  if (d < 1 || d > max)
    return {
      position: 8,
      length: 2,
      message: `Day ${text.slice(8, 10)} is invalid for ${text.slice(0, 7)} (must be 01-${max}).`,
    };
  return null;
}

/* STEP 6: The analyzer */
function analyze(line) {
  const input = line.trimEnd();
  let state = START;
  const lex = { DATE: '', STUDENTID: '', STATUS: '' };

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    const next = step(state, ch);
    if (next === null) {
      const shown = ch === ' ' ? 'space' : `'${ch}'`;
      return {
        ok: false,
        input,
        position: i,
        length: 1,
        message: `Invalid character ${shown} at position ${i + 1} while reading ${fieldOf(state)}. Expected ${expected(state)}.`,
      };
    }
    state = next;
    if (TOKEN[state] !== 'SEP') lex[TOKEN[state]] += ch;
  }

  if (!ACCEPT.has(state)) {
    return {
      ok: false,
      input,
      position: input.length,
      length: 1,
      message: `Incomplete record: input ended at position ${input.length + 1} while reading ${fieldOf(state)}. Expected ${expected(state)}.`,
    };
  }

  const dateError = validateDate(lex.DATE);
  if (dateError) {
    return {
      ok: false,
      input,
      position: dateError.position,
      length: dateError.length,
      message: `Invalid date at position ${dateError.position + 1}: ${dateError.message}`,
    };
  }

  return {
    ok: true,
    input,
    tokens: [
      { type: 'DATE', lexeme: lex.DATE },
      { type: 'STUDENTID', lexeme: lex.STUDENTID },
      { type: 'STATUS', lexeme: lex.STATUS },
    ],
  };
}

/* STEP 7: Output + interactive terminal */
function report(result) {
  if (result.ok) {
    console.log('  VALID record');
    result.tokens.forEach((t) => console.log(`    ${t.type.padEnd(10)} -> ${t.lexeme}`));
  } else {
    console.log('  INVALID record');
    console.log(`    ${result.input}`);
    console.log(`    ${' '.repeat(result.position)}${'^'.repeat(result.length)}`);
    console.log(`    ${result.message}`);
  }
}

function runTests() {
  const cases = [
    ['2024-03-15, STU-2024-001, PRESENT', true],
    ['2024-02-29, STU-2023-123, LATE', true], // leap year
    ['2023-02-29, STU-2023-123, LATE', false], // not a leap year
    ['2024-13-01, STU-2024-001, ABSENT', false], // month 13
    ['2024-04-31, STU-2024-001, ABSENT', false], // April has 30 days
    ['2024-03-15, STU-2024-01, PRESENT', false], // only 2 digits
    ['2024-03-15, stu-2024-001, PRESENT', false], // lowercase prefix
    ['2024-03-15, STU-2024-001, EXCUSE', false], // incomplete word
    ['2024-03-15, STU-2024-001, EXCUSED', true],
    ['2024-03-15, STU-2024-001, PRESENTS', false], // extra char
  ];
  let pass = 0;
  for (const [line, expectOk] of cases) {
    const good = analyze(line).ok === expectOk;
    if (good) pass++;
    console.log(`${good ? 'PASS' : 'FAIL'}  ${line}`);
  }
  console.log(`\n${pass}/${cases.length} tests passed`);
}

function interactive() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const valid = [];
  console.log('Attendance Lexical Analyzer (DFA)');
  console.log('Format: YYYY-MM-DD, STU-YYYY-NNN, PRESENT|LATE|ABSENT|EXCUSED');
  console.log("Commands: 'list' = show valid records, 'exit' = quit\n");
  rl.setPrompt('attendance> ');
  rl.prompt();

  rl.on('line', (line) => {
    const cmd = line.trim().toLowerCase();
    if (cmd === 'exit' || cmd === 'quit') return rl.close();
    if (cmd === 'list') {
      console.log(valid.length ? valid.map((v, i) => `  ${i + 1}. ${v}`).join('\n') : '  (no valid records yet)');
    } else if (cmd !== '') {
      const result = analyze(line);
      report(result);
      if (result.ok) valid.push(result.tokens.map((t) => t.lexeme).join(', '));
    }
    rl.prompt();
  });

  rl.on('close', () => {
    console.log(`\nSession ended. ${valid.length} valid record(s) accepted.`);
    process.exit(0);
  });
}

module.exports = { analyze };

if (require.main === module) {
  if (process.argv.includes('--test')) runTests();
  else interactive();
}