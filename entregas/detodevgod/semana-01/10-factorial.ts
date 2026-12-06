const num: number = 5;

if (num < 0) {
  console.log('El factorial no existe para números negativos');
} else {
  let factorial: number = 1;
    for (let i = 1; i <= num; i++) {
    factorial = factorial * i;
  }

  console.log(`El factorial de ${num} es ${factorial}`);
}