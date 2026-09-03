import {breakRepeatingKeyXor, findKeysize, hammingDistance} from '../utils.ts'
import {readFileSync} from 'node:fs'

const str1 = 'this is a test'
const str2 = 'wokka wokka!!!'

console.log(hammingDistance(Buffer.from(str1, 'utf8'), Buffer.from(str2, 'utf8')))

const buf = Buffer.from(readFileSync('data06.txt', 'utf8').replace(/\n/g, ''), 'base64');

console.log(findKeysize(buf))
console.log(breakRepeatingKeyXor(buf))