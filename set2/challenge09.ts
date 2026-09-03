import {padPKCS7} from '../utils.ts'

console.log(padPKCS7(Buffer.from('YELLOW SUBMARINE'), 20).toString('hex'))
// 59454c4c4f57205355424d4152494e4504040404

console.log(padPKCS7(Buffer.from('YELLOW SUBMARINE'), 16).length)
// 32 — не 16, добавился целый блок