import {readFileSync} from 'node:fs'
import {chunks} from '../utils.ts'

const lines = readFileSync('data08.txt', 'utf8')
  .split('\n')
  .map(l => l.trim())
  .filter(Boolean);

for (const line of lines) {
  const buf = Buffer.from(line, 'hex')
  const chunksHex = chunks(buf, 16).map((item) => item.toString('hex'))
  const set = new Set(chunksHex)

  if (chunksHex.length - set.size > 0) {
    console.log(line)
  }
}