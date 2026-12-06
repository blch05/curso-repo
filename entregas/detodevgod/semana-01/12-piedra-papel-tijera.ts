//0 es piedra, 1 es papel, y 2 es tijera


let puntosJugador: number = 0;
let puntosComputadora: number = 0;

for (let ronda = 1; ronda <= 3; ronda++) {
  const jugador: number = Math.floor(Math.random() * 3);
  const computadora: number = Math.floor(Math.random() * 3);

  console.log(`Ronda ${ronda}`);
  console.log(`Jugador: ${jugador}`);
  console.log(`Computadora: ${computadora}`);

  if (jugador === computadora) {
    console.log('Empate');
  } else if (
    (jugador === 0 && computadora === 2) ||
    (jugador === 1 && computadora === 0) ||
    (jugador === 2 && computadora === 1)
  ) {
    console.log('Gana el jugador');
    puntosJugador++;
  } else {
    console.log('Gana la computadora');
    puntosComputadora++;
  }
}

console.log(`Puntos jugador: ${puntosJugador}`);
console.log(`Puntos computadora: ${puntosComputadora}`);

if (puntosJugador > puntosComputadora) {
  console.log('Ganador final: Jugador');
} else if (puntosComputadora > puntosJugador) {
  console.log('Ganador final: Computadora');
} else {
  console.log('Empate final');
}