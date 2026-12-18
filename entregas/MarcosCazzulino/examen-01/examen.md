1)

const PlanGym = "musculacion" | "funcional" | "full";
const EstadoCuota = "al_dia" | "vencida" | "suspendido";

interface Socio {
    id: number;
    nombre: string;
    plan: PlanGym;
    cuotaMensual: number;
    estado: EstadoCuota;
}

interface RespuestaSocios {
    total: number;
    socios: Socio[];
}

2)

async function buscarSocioPorDni(dni: string): Promise<Socio | null> {
    try {
        const limpio = dni.trim();

        if (limpio === '') {
            return null;
        }

        const res = await fetch(`https://api.gym.local/socios/${limpio}`);

        if (res.status === 404) {
            return null;
        }

        if (!res.ok) {
            throw new Error(`Error HTTP: ${res.status}`);
        }

        const data = (await res.json()) as Socio;

        return data;
    } catch (error: unknown) {
        const msg = error instanceof Error ? error.message : "Error";
        console.log(`No se pudo obtener el socio: ${msg}`);
        return null;
    }
}

3)

async function cargarSocios(): Promise<Socio[]> {
    try {
        const res = await fetch("https://api.gym.local/socios");

        if (!res.ok) {
            throw new Error(`Error HTTP: ${res.status}`);
        }

        const data = (await res.json()) as RespuestaSocios;
        
        return data.socios.map((s) => ({
            id: s.id,
            nombre: s.nombre,
            plan: s.plan,
            cuotaMensual: s.cuotaMensual,
            estado: s.estado
        }));
    } catch (error: unknown) {
        const msg = error instanceof Error ? error.message : "Error";
        console.log(`No se pudo extraer los socios: ${msg}`);
        return [];
    }
}

const obtenerMorososPorPlan = (socios: Socio[], plan: PlanGym): Socio[] {
    return socios.filter((s) => s.estado === "vencida" && s.plan === plan);
}

const calcularTotalDeuda = (socios: Socio[]): number {
    Se declara un contador inicializado en 0
    Se recorre socios y, por cada socio cuyo estado (de la cuota) sea "vencida", se suma su cuotaMensual a total
    Se retorna el valor final del acumulador.
}

4)

const registrarPagoCuota = (socios: Socio[], idSocio: number): Socio[] {
    const socioActualizado = socios.map((s) => ({
        if (s.id === idSocio) {
            if (s.estado !== "suspendido") {
                ...s, estado: "al_dia";
            }
        }
    }));
}

const mostrarResumenSocio = (socios: Socio[], idSocio: number): void {
    const buscado = socios.find((s) => s.id === idSocio);
    if (buscado !== undefined) {
        console.log(`${buscado.nombre} (${buscado.plan}) - Cuota: ${buscado.cuotaMensual} [buscado.estado]`);
    } else {
        console.log(`Socio #${idSocio} no encontrado.`);
    }
}