const numero1: number = 11;
const numero2: number = 27;
const numero3: number = 13;


if (numero1 > numero2 && numero1 > numero3) {
  console.log(`El mayor es ${numero1}`);
} else if (numero2 > numero1 && numero2 > numero3) {
  console.log(`El mayor es ${numero2}`);
} else {
  console.log(`El mayor es ${numero3}`);
}