/*
Pruebas realizadas en Postman:

GET https://rickandmortyapi.com/api/character/1
Resultado: 200 OK

GET https://rickandmortyapi.com/api/character/999999
Resultado: 404 Not Found

Content-Type: application/json; charset=utf-8
Access-Control-Allow-Origin: *

Campos elegidos: id, name, status, species e image.
*/
interface Personaje {
    id: number;
    name: string;
    status: string;
    species: string;
    image: string;
}

// consulta a la api//
async function buscarPersonaje(id: number): Promise<Personaje> {
    const url = `https://rickandmortyapi.com/api/character/${id}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`No se encontró el personaje. Error ${response.status}`);
    }

    return (await response.json()) as Personaje;
}

// los errores con try y catch//
async function mostrarPersonaje(id: number): Promise<void> {
    try {
        const personaje = await buscarPersonaje(id);

        console.log("Nombre:", personaje.name);
        console.log("Especie:", personaje.species);
        console.log("Estado:", personaje.status);
        console.log("Imagen:", personaje.image);

    } catch (error: unknown) {
        if (error instanceof Error) {
            console.log("Error:", error.message);
        } else {
            console.log("Ocurrió un error desconocido");
        }
    }
}

//pruebas de el api//
async function main(): Promise<void> {
    console.log("Buscando personaje 1");
    await mostrarPersonaje(1);

    console.log("\nBuscando personaje 999999");
await mostrarPersonaje(999999);
}

main();