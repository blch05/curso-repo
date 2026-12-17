let numero: number = 10;
let suma: number = 0;

for (let i: number = 1; i <= numero; i++){
    if(i % 2 === 0){
        suma = suma + i;
    }
}
console.log("la suma de los pares es: " + suma);
