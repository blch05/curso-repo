let numero: number = 5; 
let factorial: number = 1;

 if(numero < 0){
    console.log("no se puede calcular el factorial de un numero negativo");
 } else {
   for (let i: number = 1; i <= numero; i++){
    factorial = factorial *i;
   }
   console.log("El factorial de " + numero + " es: " + factorial);

 }