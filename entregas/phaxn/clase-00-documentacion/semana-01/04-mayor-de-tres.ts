let numero1: number = 15
let numero2: number = 22
let numero3: number = 10

if(numero1 > numero2 && numero1 > numero3){
    console.log("el numero mayor es: " + numero1);
} else if (numero2 > numero1 && numero2 > numero3) {
    console.log("el numero mayor es:" + numero2);
} else if (numero3 > numero1 && numero3 > numero2) {
    console.log("el numero mayor es:" + numero3);
} else {
    console.log("hay dos o mas numeros iguales o todos son iguales.");
}