import './style.css';
import {
  configurarBuscador,
  configurarEncabezado,
  mostrarCargando,
  mostrarError,
  mostrarResultados,
  type TarjetaItem,
} from './ui';

// ============================================================================
// SEMANA 3 — TU CÓDIGO VA EN ESTE ARCHIVO
// ============================================================================
// Podés usar PokéAPI (ejemplo de clase) o CUALQUIER API pública que hayas
// probado primero en Postman (sin API key obligatoria y con CORS abierto).
// Revisá las 6 APIs verificadas en `clases/semana-03/consigna.md`.
// ============================================================================

// Personalizá el título con el nombre de la API que elegiste:
configurarEncabezado(
  'Probando API Rest con Marcos Cazzulino',
  'PokéAPI'
);

// TODO 1: Definí acá las `interface` exactas según el JSON que viste en Postman.
// Regla: solo hace falta declarar los campos que vas a usar, respetando los
// nombres exactos del JSON (ej. `name`, `weight`). Cero `any` y cero `enum`.
//
// Ejemplo (si usás PokéAPI):
//
// interface TipoSlot {
//   type: { name: string };
// }
//
// interface Pokemon {
//   id: number;
//   name: string;
//   height: number;
//   weight: number;
//   types: TipoSlot[];
//   sprites: { front_default: string | null };
// }
//
// interface ItemListaPokemon {
//   name: string;
//   url: string;
// }
//
// interface RespuestaListaPokemon {
//   results: ItemListaPokemon[];
// }

interface Pokemon {
    id: number;
    name: string;
    order: number;
}

interface PokemonLista {
  name: string,
  url: string,
}

interface RespuestaListaPokemon {
  results: PokemonLista[];
}

// TODO 2: Completá esta función asíncrona para:
//   1. Armar la URL según si `termino` está vacío (listado inicial) o tiene texto
//      (búsqueda por nombre usando `encodeURIComponent(termino.toLowerCase())`).
//   2. Hacer `const response = await fetch(url);`
//   3. Validar `if (!response.ok)` ANTES de llamar a `response.json()`:
//      `throw new Error(\`Error HTTP \${response.status}\`);`
//   4. Parsear el JSON con tu `interface`:
//      `const data = (await response.json()) as TuInterface;`
//   5. Devolver un array `TarjetaItem[]` usando `.map()` (o `[unaTarjeta]` si
//      buscaste un solo recurso como `/pokemon/pikachu`).
async function buscarEnApi(termino: string): Promise<TarjetaItem[]> {
  console.log('Buscando término:', termino);

  let url: string;

  if (termino.trim() === "") {
    url = "https://pokeapi.co/api/v2/pokemon";
  } else {
    url = `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(termino.toLowerCase())}`;
  }

  const response = await fetch(url);

  if (response.status === 404) {
    return [];
  }

  if (!response.ok) {
    throw new Error(`Error HTTP ${response.status}`);
  }

  if (termino.trim() === "") {
    const data = (await response.json()) as RespuestaListaPokemon;

    return data.results.map(pokemon => ({
      id: pokemon.name,
      titulo: pokemon.name,
      subtitulo: "Pokémon"
    }));
  } else {
    const data = (await response.json()) as Pokemon;

    const tarjeta: TarjetaItem = {
      id: data.id,
      titulo: data.name,
      subtitulo: String(data.order)
    };

    return [tarjeta];
  }
}

// TODO 3: Esta función conecta tu `buscarEnApi` con los 4 estados de la UI:
//   Loading -> Data / Empty -> Error (atrapado por try / catch).
// Tip: para probar el estado Error de red real, abrí DevTools (F12) -> Network
// y cambiá "No throttling" a "Offline" antes de apretar Buscar.
async function cargarDatos(termino: string): Promise<void> {
  mostrarCargando();

  try {
    const items: TarjetaItem[] = await buscarEnApi(termino);
    mostrarResultados(items);
  } catch (error: unknown) {
    const mensaje =
      error instanceof Error
        ? error.message
        : 'Error inesperado al consultar la API.';
    mostrarError(mensaje);
  }
}

// Conecta el formulario de búsqueda y dispara la carga inicial al abrir la página.
configurarBuscador((termino) => {
  void cargarDatos(termino);
});

void cargarDatos('');