import {soma} from './soma.js'
import {subtracao} from './subtracao.js'
import {multiplicacao} from './multiplicacao.js'
import {divisao} from './divisao.js'

const a = 2
const b = 3

console.log(`Números base utilizados: ${a} e ${b}`)

console.log('O resultado da soma é:', soma(a,b))
console.log('O resultado da subtração é:', subtracao(a,b))
console.log('O resultado da multiplicação é:', multiplicacao(a,b))
console.log('O resultado da divisão é:', divisao(a,b))