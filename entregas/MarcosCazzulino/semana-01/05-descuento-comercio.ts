const monto: number = 19000;
const esSocio: boolean = false;

let total: number = 0;
let descuento: number = 0;

if (monto > 20000) {
    descuento = 0.15;

    if (esSocio) {
        descuento = 0.20;
    };
};

total = monto - (monto * descuento);

console.log(`$${monto} - ${descuento * 100}% = $${total}`)