#!/usr/bin/env node
import { encode, decode, encodeChecked, decodeChecked, validate } from 'base58-core';

const args = process.argv.slice(2);
const command = args[0];
const input = args.slice(1).join(' ');

async function readStdin() {
  if (process.stdin.isTTY) return '';
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString().trim();
}

function help() {
  console.log("base58-cli - Base58 encode/decode from the command line\n");
  console.log("Usage:");
  console.log('  base58-cli encode "hello"');
  console.log('  base58-cli decode "9Ajdvzr"');
  console.log('  echo "hello" | base58-cli encode');
  console.log('  base58-cli check-encode "hello"');
  console.log('  base58-cli check-decode "3yZe7d"');
  console.log('  base58-cli validate "9Ajdvzr"');
  process.exit(0);
}

if (!command || command === '--help' || command === '-h') help();

const data = input || await readStdin();

if (!data && command !== 'validate') {
  console.error('Error: no input provided');
  process.exit(1);
}

try {
  switch (command) {
    case 'encode':
      console.log(encode(Buffer.from(data)));
      break;
    case 'decode':
      console.log(Buffer.from(decode(data)).toString('utf8'));
      break;
    case 'check-encode':
      console.log(encodeChecked(Buffer.from(data)));
      break;
    case 'check-decode':
      console.log(Buffer.from(decodeChecked(data)).toString('utf8'));
      break;
    case 'validate':
      console.log(validate(data) ? 'valid' : 'invalid');
      process.exit(validate(data) ? 0 : 1);
      break;
    default:
      console.error("Unknown command: " + command);
      help();
  }
} catch (e) {
  console.error("Error: " + e.message);
  process.exit(1);
}
