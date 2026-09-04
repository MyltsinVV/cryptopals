import {randomBytes} from 'node:crypto'
import {cbcEncrypt, chunks, ecbEncrypt} from '../utils.ts'

function encryptionOracleTest(input: Buffer): {cipher: Buffer, mode: 'ECB' | 'CBC'} {
  const key = randomBytes(16)
  const prefix = randomBytes(5 + Math.floor(Math.random() * 6))
  const suffix = randomBytes(5 + Math.floor(Math.random() * 6))
  const data = Buffer.concat([prefix, input, suffix]);

  if (Math.random() < 0.5) {
    return {cipher: ecbEncrypt(data, key), mode: 'ECB'}
  }

  return {cipher: cbcEncrypt(data, key, randomBytes(16)), mode: 'CBC'}
}

function encryptionOracle(input: Buffer): Buffer {
  const {cipher} = encryptionOracleTest(input)

  return cipher
}

function detectEncryptionMode(oracle: (buf: Buffer) => Buffer): 'ECB' | 'CBC' {
  const text = 'A'.repeat(48)
  const buf = oracle(Buffer.from(text))

  const chunksHex = chunks(buf, 16).map((item) => item.toString('hex'))
  const set = new Set(chunksHex)

  if (chunksHex.length - set.size > 0) {
    return 'ECB'
  }

  return 'CBC'
}

let count = 0
let countECB = 0
let countCBC = 0

for (let i = 0; i < 1000; i++) {
  let mode1

  const mode2 = detectEncryptionMode((buf: Buffer) => {
    let {cipher, mode} = encryptionOracleTest(buf)
    mode1 = mode
    return cipher
  })

  if (mode1 !== mode2) count++
  if (mode1 === 'ECB') countECB++
  if (mode1 === 'CBC') countCBC++
}

console.log(count, countECB, countCBC)
