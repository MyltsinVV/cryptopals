import {readFileSync} from 'node:fs'
import {ecbDecrypt} from '../utils.ts'

const key = 'YELLOW SUBMARINE'
const buf = Buffer.from(readFileSync('data07.txt', 'utf8').replace(/\n/g, ''), 'base64');

console.log(ecbDecrypt(buf, Buffer.from(key)).toString('utf8'));