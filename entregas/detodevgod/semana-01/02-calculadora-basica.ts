const valor1: number = 6
const valor2: number = 2
const operador: '+' | '-' | '*' | '/'  = '+';

if(operador === '+'){
    console.log(`resultado suma: ${valor1 + valor2}`)
} else if (operador === '-'){
    console.log(`resultado resta: ${valor1 - valor2}`)
} else if (operador === '*'){
    console.log(`resultado multiplicacion: ${valor1 * valor2}`)
} else if (operador === '/'){
    console.log(`resultado division: ${valor1 / valor2}`)
}