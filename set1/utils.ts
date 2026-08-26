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