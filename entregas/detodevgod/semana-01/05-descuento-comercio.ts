const esSocio: boolean = true;
const compra: number = 100000;
let descuento: number = 0;
let totalFinal: number = compra;
if (compra > 20000 && esSocio) {
  descuento = compra * 0.20;
  totalFinal = compra - descuento;
} else if (compra > 20000) {
  descuento = compra * 0.15;
  totalFinal = compra - descuento;
}

console.log(`Descuento final: $${descuento}`);
console.log(`Total final: $${totalFinal}`);