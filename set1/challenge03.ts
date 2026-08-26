import {xor} from './challenge02.ts'

const RegExp = /[a-z ]/i

export function breakSingleByteXor(buf: Buffer): {text: string, ves: number, key: number} {
  let max = {text: '', ves: 0, key: -1}

  for (let i = 0; i <= 255; i++) {
    const xorResult = xor(buf, Buffer.alloc(buf.length, i)).toString('latin1')
    const ves = xorResult.split('').reduce((prev, curr) => prev + Number(RegExp.test(curr)), 0) / xorResult.length

    if (ves > max.ves) {
      max = {text: xorResult, ves, key: i}
    }
  }

  return max
}

// Tests
// const str = '1b37373331363f78151b7f2b783431333d78397828372d363c78373e783a393b3736'
// const buf = Buffer.from(str, 'hex')
//
// console.log(breakSingleByteXor(buf))