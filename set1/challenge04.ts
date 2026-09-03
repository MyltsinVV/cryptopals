import { readFileSync } from 'node:fs';
import {breakSingleByteXor} from '../utils.ts'

const lines = readFileSync('data04.txt', 'utf8')
  .split('\n')
  .map(l => l.trim())
  .filter(Boolean);


let max = {text: '', score: 0, key: -1};

for (let line of lines) {
  const lineRes = breakSingleByteXor(Buffer.from(line, 'hex'))

  if (lineRes.score > max.score) {
    max = lineRes;
  }
}

console.log(max)