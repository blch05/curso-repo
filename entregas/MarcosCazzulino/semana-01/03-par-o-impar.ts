const x: number = -1;

const esPar: boolean = x % 2 === 0;
const esPositivo: boolean = x + x > 0;
const esCero: boolean = x * x === 0;

console.log(`¿x es par? ${esPar ? "sí" : "no"}`)
if (x !== 0) {
    console.log(`¿x es positivo o negativo? ${esPositivo ? "Positivo" : "Negativo"}`)
}

console.log(`¿x es 0? ${esCero ? "sí" : "no"}`)