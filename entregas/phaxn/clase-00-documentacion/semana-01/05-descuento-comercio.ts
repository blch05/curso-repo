let monto: number = 25000;
let esSocio: boolean = true;

let descuento: number = 0;
let totalfinal: number = 0;

if (monto > 20000 && esSocio === true) {
    descuento = 20;
} else if (monto > 20000) {
    descuento = 15;
}

totalfinal = Number((monto - (monto * descuento / 100)).toFixed(2));

console.log("monto de la compra: $" + monto);
console.log("descuento aplicado: " + descuento + "%");
console.log("total final: $" + totalfinal);
