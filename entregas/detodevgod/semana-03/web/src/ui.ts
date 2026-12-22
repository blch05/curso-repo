/**
 * ============================================================================
 * CAPA DE INTERFAZ (DOM IMPERATIVO) — YA ARMADA POR EL PROFE
 * ============================================================================
 * No hace falta modificar este archivo para la entrega, pero TE RECOMENDAMOS
 * LEERLO para ver cómo funciona el DOM en JavaScript/TypeScript puro:
 *   - `document.querySelector(...)` busca nodos del árbol HTML.
 *   - `addEventListener('submit', ...)` + `evento.preventDefault()` captura
 *     el envío del formulario sin recargar la página.
 *   - `document.createElement(...)` y `textContent` construyen tarjetas de
 *     forma segura (sin `innerHTML` con datos externos).
 *
 * En Semana 5 vas a ver cómo React reemplaza todo este trabajo manual por
 * componentes declarativos (`UI = f(state)`).
 * ============================================================================
 */

/**
 * Contrato genérico de tarjeta para la interfaz.
 * Así podés conectar CUALQUIER API pública (Rick & Morty, DummyJSON,
 * Spaceflight News, SWAPI, PokéAPI, etc.) transformando sus datos con `.map()`.
 */
export interface TarjetaItem {
  id: number | string;
  titulo: string;
  subtitulo: string;
  detalle?: string;
  imagen?: string;
  badge?: string;
}

const elTitulo = document.querySelector<HTMLHeadingElement>('#app-titulo');
const elSubtitulo = document.querySelector<HTMLParagraphElement>('#app-subtitulo');
const elForm = document.querySelector<HTMLFormElement>('#form-busqueda');
const elInput = document.querySelector<HTMLInputElement>('#input-busqueda');
const elBtnBuscar = elForm?.querySelector<HTMLButtonElement>('button[type="submit"]') ?? null;
const elBtnLimpiar = document.querySelector<HTMLButtonElement>('#btn-limpiar');

const elCargando = document.querySelector<HTMLElement>('#estado-cargando');
const elError = document.querySelector<HTMLElement>('#estado-error');
const elMensajeError = document.querySelector<HTMLParagraphElement>('#mensaje-error');
const elVacio = document.querySelector<HTMLElement>('#estado-vacio');
const elContador = document.querySelector<HTMLParagraphElement>('#contador-resultados');
const elGrilla = document.querySelector<HTMLDivElement>('#grilla-resultados');

function setControlesBloqueados(bloqueado: boolean): void {
  if (elBtnBuscar) elBtnBuscar.disabled = bloqueado;
  if (elBtnLimpiar) elBtnLimpiar.disabled = bloqueado;
}

function ocultarEstados(): void {
  elCargando?.classList.add('hidden');
  elError?.classList.add('hidden');
  elVacio?.classList.add('hidden');
  elContador?.classList.add('hidden');
  if (elGrilla) {
    elGrilla.replaceChildren();
  }
}

export function configurarEncabezado(titulo: string, subtitulo: string): void {
  if (elTitulo) elTitulo.textContent = titulo;
  if (elSubtitulo) elSubtitulo.textContent = subtitulo;
}

export function mostrarCargando(): void {
  ocultarEstados();
  setControlesBloqueados(true);
  elCargando?.classList.remove('hidden');
}

export function mostrarError(mensaje: string): void {
  ocultarEstados();
  setControlesBloqueados(false);
  if (elMensajeError) {
    elMensajeError.textContent = mensaje;
  }
  elError?.classList.remove('hidden');
}

export function mostrarResultados(items: TarjetaItem[]): void {
  ocultarEstados();
  setControlesBloqueados(false);

  if (items.length === 0) {
    elVacio?.classList.remove('hidden');
    return;
  }

  if (elContador) {
    elContador.textContent = `Mostrando ${items.length} resultado${items.length === 1 ? '' : 's'}`;
    elContador.classList.remove('hidden');
  }

  if (!elGrilla) return;

  const fragmento = document.createDocumentFragment();

  items.forEach((item) => {
    const card = document.createElement('article');
    card.className =
      'rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden flex flex-col hover:border-zinc-700 transition';

    if (item.imagen) {
      const img = document.createElement('img');
      img.src = item.imagen;
      img.alt = item.titulo;
      img.loading = 'lazy';
      img.className = 'w-full h-48 object-cover bg-zinc-950';
      card.appendChild(img);
    }

    const body = document.createElement('div');
    body.className = 'p-4 flex-1 flex flex-col gap-1.5';

    const topRow = document.createElement('div');
    topRow.className = 'flex items-start justify-between gap-2';

    const h2 = document.createElement('h2');
    h2.className = 'text-base font-semibold text-white leading-snug';
    h2.textContent = item.titulo;
    topRow.appendChild(h2);

    if (item.badge) {
      const badge = document.createElement('span');
      badge.className =
        'shrink-0 rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 text-xs font-medium text-blue-300';
      badge.textContent = item.badge;
      topRow.appendChild(badge);
    }

    const sub = document.createElement('p');
    sub.className = 'text-sm text-zinc-400';
    sub.textContent = item.subtitulo;

    body.appendChild(topRow);
    body.appendChild(sub);

    if (item.detalle) {
      const det = document.createElement('p');
      det.className = 'mt-auto pt-2 text-xs font-mono text-zinc-500';
      det.textContent = item.detalle;
      body.appendChild(det);
    }

    card.appendChild(body);
    fragmento.appendChild(card);
  });

  elGrilla.appendChild(fragmento);
}

export function configurarBuscador(alBuscar: (termino: string) => void): void {
  elForm?.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const termino = elInput?.value.trim() ?? '';
    alBuscar(termino);
  });

  elBtnLimpiar?.addEventListener('click', () => {
    if (elInput) {
      elInput.value = '';
    }
    alBuscar('');
  });
}
