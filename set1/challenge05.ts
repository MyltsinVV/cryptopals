import {repeatingKeyXor} from '../utils.ts'

const str = "Burning 'em, if you ain't quick and nimble\nI go crazy when I hear a cymbal"
console.log(repeatingKeyXor(Buffer.from(str, 'utf8'), Buffer.from('ICE', 'utf8')).toString('hex'))