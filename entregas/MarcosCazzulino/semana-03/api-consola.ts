/**
En Postman hice las siguientes pruebas:
    - https://pokeapi.co/api/v2/pokemon/pikachu
        Me devolvió un state code 200 OK

    - https://pokeapi.co/api/v2/pokemon/pikachulin
        Me devolvió un state code 404 Not Found

    Decidí tipar los campos: id, name y order
 */

interface Pokemon {
    id: number;
    name: string;
    order: number;
}

async function buscarPokemon(nombre: string): Promise<Pokemon> {
    const url = `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(nombre.toLowerCase())}`;
    const res = await fetch(url);
    if (!res.ok) {
        throw new Error(`Error HTTP: ${res.status}`);
    }
    return (await res.json()) as Pokemon;
}

async function mostrarPokemon(nombre: string): Promise<void> {
    try {
        const pokemon: Pokemon = await buscarPokemon(nombre);
        console.log(`${pokemon.id}: ${pokemon.name} | Orden: ${pokemon.order}`);
    } catch (error: unknown) {
        const msg = error instanceof Error ? error.message : "Error";
        console.log(`"${nombre}" -> ${msg}`);
    }
}

async function main(): Promise<void> {
    await mostrarPokemon("pikachu");
    await mostrarPokemon("pikachulin");
}

main()