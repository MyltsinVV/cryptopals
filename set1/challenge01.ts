const str = '49276d206b696c6c696e6720796f757220627261696e206c696b65206120706f69736f6e6f7573206d757368726f6f6d'
const result = 'SSdtIGtpbGxpbmcgeW91ciBicmFpbiBsaWtlIGEgcG9pc29ub3VzIG11c2hyb29t'

const buff = Buffer.from(str, 'hex')
console.log(buff.toString('base64'), result)
console.log(Buffer.from(str, 'hex').toString('utf8'))