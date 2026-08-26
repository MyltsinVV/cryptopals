import { readFileSync } from 'node:fs';
import {breakSingleByteXor} from './challenge03.ts'

const lines = readFileSync('data04.txt', 'utf8')
  .split('\n')
  .map(l => l.trim())
  .filter(Boolean);


let max = {text: '', ves: 0, key: -1};

for (let line of lines) {
  const lineRes = breakSingleByteXor(Buffer.from(line, 'hex'))

  if (lineRes.ves >= max.ves) {
    max = lineRes;
  }
}

console.log(max)