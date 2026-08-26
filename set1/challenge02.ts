export function xor (a: Buffer, b: Buffer): Buffer {
  if (a.length !== b.length) throw new Error('разная длина')

  const output = Buffer.alloc(a.length)

  for (let i = 0; i < a.length; i++) {
    output[i] = a[i] ^ b[i]
  }

  return output
}

// Tests
// const str1 = '1c0111001f010100061a024b53535009181c'
// const str2 = '686974207468652062756c6c277320657965'
// const result = '746865206b696420646f6e277420706c6179'
//
// const xorBuff = xor(Buffer.from(str1, 'hex'), Buffer.from(str2, 'hex'))
//
// console.log(xorBuff.toString('hex'), '746865206b696420646f6e277420706c6179')
// console.log(Buffer.from(str1, 'hex').toString('utf8'))
// console.log(Buffer.from(str2, 'hex').toString('utf8'))
// console.log(xorBuff.toString('utf8'))
