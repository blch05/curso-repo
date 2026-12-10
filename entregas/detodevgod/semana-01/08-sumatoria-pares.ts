const n: number = 17;

let suma: number = 0;

for (let i = 1; i <= n; i++) {
  if (i % 2 === 0) {
    suma = suma + i;
  }
}

console.log(`La suma de los números pares es: ${suma}`);