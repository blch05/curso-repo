let usuario: number;
let computadora: number;

let jugadaUsuario: string;
let jugadaCompu: string;

let winUsuario: number = 0;
let winCompu: number = 0;
let empate: number = 0;

// 3 = Piedra
// 2 = Papel
// 1 = Tijera
for (let i: number = 0; i < 3; i++) {

    console.log(`---------- Ronda ${i + 1} ----------\n`)

    usuario = Math.floor(Math.random() * (3 - 1 + 1)) + 1;
    if (usuario === 3) {
        jugadaUsuario = "Piedra";
    } else if (usuario === 2) {
        jugadaUsuario = "Papel";
    } else {
        jugadaUsuario = "Tijera";
    }
    console.log(`El usuario juega: ${jugadaUsuario}`);

    computadora = Math.floor(Math.random() * (3 - 1 + 1)) + 1;
    if (computadora === 3) {
        jugadaCompu = "Piedra";
    } else if (computadora === 2) {
        jugadaCompu = "Papel";
    } else {
        jugadaCompu = "Tijera";
    }
    console.log(`La computadora juega: ${jugadaCompu}\n`);

    if (usuario === computadora){
        empate++;
        console.log("Esta ronda es un empate\n");
    }

    else if ((usuario === 3 && computadora === 1) ||
    (usuario === 2 && computadora === 3) ||
    (usuario === 1 && computadora === 2)) {
        winUsuario++;
        console.log("el usuario gana esta ronda\n");
    }

    else {
        winCompu++;
        console.log("la compu gana esta ronda\n");
    }
}

if (winCompu > winUsuario) {
        console.log(`Resultado final: Gana la Computadora (C: ${winCompu} | E: ${empate} | U: ${winUsuario})`);
    } else if (winUsuario > winCompu) {
        console.log(`Resultado final: Gana el Usuario (C: ${winCompu} | E: ${empate} | U: ${winUsuario})`);
    } else {
        console.log(`Resultado final: Empate (C: ${winCompu} | E: ${empate} | U: ${winUsuario})`);
    }