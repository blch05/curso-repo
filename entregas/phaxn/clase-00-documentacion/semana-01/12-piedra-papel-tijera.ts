let opciones: string[] = ["piedra" , "papel", "tijera"];

let puntosjugador: number = 0;
let puntoscomputadora: number = 0;

for(let i: number = 1; i <= 3; i++){

    let jugador: string = opciones[i - 1];
    let computadora: string = opciones [Math.floor(Math.random() *3)];

    console.log("ronda" + i);
    console.log("jugador: " + jugador);
    console.log("computadora: " + computadora);

    if(jugador === computadora){
        console.log("empate");
    } else if (
        (jugador === "piedra" && computadora === "tijera") ||
        (jugador === "papel" && computadora === "piedra") ||
        (jugador === "tijera" && computadora == "papel")
    ) {
        console.log("gana el jugador");
           puntosjugador++;
    } else {
        console.log("gana la computadora");
        puntoscomputadora++;
        }
        console.log("----------------");
}

if (puntosjugador > puntoscomputadora) {
    console.log("El jugador gana la partida");
} else if (puntoscomputadora > puntosjugador) {
    console.log("Gana la computadora");
} else {
    console.log("Ambos empataron");
}