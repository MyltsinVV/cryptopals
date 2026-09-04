import {readFileSync} from 'node:fs'
import {cbcDecrypt, cbcEncrypt} from '../utils.ts'

const key = Buffer.from('YELLOW SUBMARINE')
const buf = Buffer.from(readFileSync('data10.txt', 'utf8').replace(/\n/g, ''), 'base64');

console.log(cbcDecrypt(buf, key, Buffer.alloc(16)).toString('utf8'))

// проверка cbcEncrypt
const key2 = Buffer.from('YELLOW SUBMARINE');
const iv = Buffer.alloc(16);
const text = Buffer.from('hello CBC world, this is a test');
console.log(cbcDecrypt(cbcEncrypt(text, key2, iv), key2, iv).toString('utf8'));