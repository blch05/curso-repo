import './style.css';
import {
  configurarBuscador,
  configurarEncabezado,
  mostrarCargando,
  mostrarError,
  mostrarResultados,
  type TarjetaItem,
} from './ui';

configurarEncabezado(
  'Personajes de Rick and Morty',
  'Buscá personajes y conocé sus datos'
);

interface Personaje {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
}

interface RespuestaPersonajes {
  results: Personaje[];
}

// Consulta los personajes de la API
async function buscarEnApi(termino: string): Promise<TarjetaItem[]> {
  const url = termino
    ? `https://rickandmortyapi.com/api/character/?name=${encodeURIComponent(termino.toLowerCase())}`
    : 'https://rickandmortyapi.com/api/character';

  const response = await fetch(url);

  if (!response.ok) {
    if (response.status === 404 && termino) {
      return [];
    }
    throw new Error(`Error HTTP ${response.status}`);
  }

  const data = (await response.json()) as RespuestaPersonajes;

  return data.results.map((personaje) => ({
    id: personaje.id,
    titulo: personaje.name,
    subtitulo: personaje.species,
    detalle: `Estado: ${personaje.status}`,
    imagen: personaje.image,
    badge: personaje.status,
  }));
}

// Muestra los resultados o los errores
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

configurarBuscador((termino) => {
  void cargarDatos(termino);
});

void cargarDatos('');