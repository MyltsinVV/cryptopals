import {readFileSync} from 'node:fs'
import {createDecipheriv} from "node:crypto";

const key = 'YELLOW SUBMARINE'
const buf = Buffer.from(readFileSync('data07.txt', 'utf8').replace(/\n/g, ''), 'base64');
const decipher = createDecipheriv('aes-128-ecb', key, null);
const out = Buffer.concat([decipher.update(buf), decipher.final()]);

console.log(out.toString('utf8'));