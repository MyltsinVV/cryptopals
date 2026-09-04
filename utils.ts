import {createCipheriv, createDecipheriv} from 'node:crypto'

export function xor(a: Buffer, b: Buffer): Buffer {
  if (a.length !== b.length) throw new Error('разная длина')

  const output = Buffer.alloc(a.length)

  for (let i = 0; i < a.length; i++) {
    output[i] = a[i] ^ b[i]
  }

  return output
}

export function scoreEnglish(text: string): number {
  const regExp = /[a-z ]/i
  return text.split('').reduce((prev, curr) => prev + Number(regExp.test(curr)), 0) / text.length
}

export function breakSingleByteXor(buf: Buffer): {text: string, score: number, key: number} {
  let max = {text: '', score: 0, key: -1}

  for (let i = 0; i <= 255; i++) {
    const xorResult = xor(buf, Buffer.alloc(buf.length, i)).toString('latin1')
    const score = scoreEnglish(xorResult)

    if (score > max.score) {
      max = {text: xorResult, score, key: i}
    }
  }

  return max
}

export function repeatingKeyXor(buf: Buffer, key: Buffer): Buffer {
  const output = Buffer.alloc(buf.length)

  for (let i = 0; i < buf.length; i++) {
    output[i] = buf[i] ^ key[i % key.length]
  }

  return output
}

export function hammingDistance(a: Buffer, b: Buffer): number {
  if (a.length !== b.length) throw new Error('разные длины')

  let count = 0

  for (const byte of xor(a, b)) {
    const byte2 = byte.toString(2)

    for (let j = 0; j < byte2.length; j++) {
      if (byte2[j] === '1') count++
    }
  }

  return count
}

export function findKeysize(buf: Buffer, sampleBlocks = 15): number {
  const arr: {keysize: number, score: number}[] = []

  for (let keysize = 2; keysize <= 40; keysize++) {
    const blocks = Array.from({length: sampleBlocks}, (_, i) => buf.subarray(i * keysize, (i + 1) * keysize))

    let total = 0
    let pairs = 0

    for (let i = 0; i < blocks.length; i++) {
      for (let j = i + 1; j < blocks.length; j++) {
        total += hammingDistance(blocks[i], blocks[j]);
        pairs++
      }
    }

    arr.push({keysize, score: total / pairs / keysize})
  }

  arr.sort((a, b) => a.score - b.score)

  return arr[0].keysize
}

export function breakRepeatingKeyXor(buf: Buffer): { key: Buffer, text: string } {
  const keysize = findKeysize(buf)
  const keyBytes = []

  for (let i = 0; i < keysize; i++) {
    const arr = []

    for (let j = i; j < buf.length; j += keysize) {
      arr.push(buf[j])
    }

    keyBytes.push(breakSingleByteXor(Buffer.from(arr)).key)
  }


  const keyBuffer = Buffer.from(keyBytes)
  const resultBuffer = repeatingKeyXor(buf, keyBuffer)

  return {
    key: keyBuffer,
    text: resultBuffer.toString('utf8')
  }
}

export function chunks(buf: Buffer, size: number): Buffer[] {
  const output: Buffer[] = []

  for (let i = 0; i < buf.length; i += size) {
    output.push(buf.subarray(i, i + size))
  }

  return output
}

export function padPKCS7(buf: Buffer, size: number): Buffer {
  const addSize = size - (buf.length % size)

  return Buffer.concat([buf, Buffer.alloc(addSize, addSize)])
}

export function ecbDecrypt(buf: Buffer, key: Buffer, autoPadding = true): Buffer {
  const decipher = createDecipheriv('aes-128-ecb', key, null)
  decipher.setAutoPadding(autoPadding)

  return  Buffer.concat([decipher.update(buf), decipher.final()])
}

export function ecbEncrypt(buf: Buffer, key: Buffer, autoPadding = true): Buffer {
  const cipher = createCipheriv('aes-128-ecb', key, null)
  cipher.setAutoPadding(autoPadding)

  return  Buffer.concat([cipher.update(buf), cipher.final()])
}

function aesDecryptBlock(block: Buffer, key: Buffer): Buffer {
  const d = createDecipheriv('aes-128-ecb', key, null);
  d.setAutoPadding(false);

  return Buffer.concat([d.update(block), d.final()]);
}

export function cbcDecrypt(buf: Buffer, key: Buffer, iv: Buffer): Buffer {
  const output: Buffer[] = []
  let prev: Buffer = iv

  for (const chunk of chunks(buf, 16)) {
    const plain = xor(aesDecryptBlock(chunk, key), prev)
    output.push(plain)
    prev = chunk
  }

  return Buffer.concat(output)
}

function aesEncryptBlock(block: Buffer, key: Buffer): Buffer {
  const d = createCipheriv('aes-128-ecb', key, null);
  d.setAutoPadding(false);

  return Buffer.concat([d.update(block), d.final()]);
}

export function cbcEncrypt(buf: Buffer, key: Buffer, iv: Buffer): Buffer {
  const output: Buffer[] = []
  let prev: Buffer = iv
  buf = padPKCS7(buf, 16)

  for (const chunk of chunks(buf, 16)) {
    const plain = aesEncryptBlock(xor(chunk, prev), key)
    output.push(plain)
    prev = plain
  }

  return Buffer.concat(output)
}