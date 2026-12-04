let operador: '+' | '-' | '*' | '/';

const a: number = 2;
const b: number = 0;


operador = '+';
if (operador === '+') {
    console.log(`${a} + ${b} = ${a + b}`)
}

operador = '-';
if (operador === '-') {
    console.log(`${a} - ${b} = ${a - b}`)
}

operador = '*';
if (operador === '*') {
    console.log(`${a} * ${b} = ${a * b}`)
}

operador = '/';
if (operador === '/') {
    if (b === 0) {
        console.log('No se puede dividir por 0')
    }

    if (b !== 0) {
        console.log(`${a} / ${b} = ${a / b}`)
    }
}