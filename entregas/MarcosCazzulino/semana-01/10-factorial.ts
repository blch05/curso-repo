let tope: number = 1;
let numero: number = tope;
let factorial: number = 1;

if (numero === 0) {
    console.log(`0! = ${1}`);
} else if (numero > 0) {

    while (numero > 0) {
        factorial = factorial * numero
        numero--;
    }
    
    console.log(`${tope}! = ${factorial}`);
}
