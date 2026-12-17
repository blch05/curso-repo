const number1: number = 10; 
const number2: number = 6;
const operador: '+'|'-'|'*'|'/' = '-';
let resultado: number|string=0; 

 switch(operador){
  case '+':
    resultado = number1 + number2;
    break;
  case '-':
    resultado = number1 - number2;
    break;
  case '*':
    resultado = number1 * number2;
    break;
  case '/':
    if (number2 === 0) {
      resultado = 'error: no se puede dividir por cero';
    } else {
      resultado = number1 / number2;
    }
    break;
}
 console.log(`resultado: ${resultado}`);