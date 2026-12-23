

type planesdegimnasio = 
    "musculación"|"funcional"|"full"
type estadodecuota =
     "al_dia"|"adeuda"|"suspendido"

interface socio{
    id: number;
    nombre: string;
    plan: planesdegimnasio;
    cuotaprecio: number;
    estado: estadodecuota;
}
interface RespuestaSocios{
    total: number;
    socios: socio[]
}

async function  buscarSocioPorDni(dni: string): Promise < socio | null> {
    try{
        const limpio = dni.trim();
        if (limpio === "") {
            return null;
        }
        const res = await fetch(
            `https://api.gym.local/socios/`
        );
        if(res.status === 404) {
            return null
        }
        if(!res.ok) {
            throw new Error(`Error HTTP: ${res.status}`)
        }
        return (await res.json()) as socio;

    } catch(error: desconocido){
        const msj = error desconocido ? error.message : "error";
        console.log(`No se pudo obtener el socio: ${msg}`);
        return null;
    }
}

//punto3//
async function cargarsocios() : promise<socio[]> {
    try {
        const res = await fetch ("https://api.gym.local/socios/");
        if (!res.ok) {
            throw new Error(` Error HTTP: ${res.status}`);
        }
        const data = (await res.json ()) as RespuestaSocios;

        return data.socios.map((s) => ({
            id:s.id,
            nombre:s.nombre,
            plan:s.plan
            CuotaPrecio: s.cuotaprecio
            estado: s.estado
        });

    }catch( error:desconocido){
        const msj = error desconocido ? error.message : "error";
        console.log(`No se puedieron cargar los socios: ${msg}`);
        return [];

    }
}
function obtenerMorososPorPlan(socios: Socio[], plan: planesdegimnasio)
    socios: socio[],
    plan: plangym
): socio[] {
    return socios.filter(
        (s) => s.estado === "vencida" && s.plan === plan
    );
}
function calcularTotalDeuda(socios: Socio[]) : number {
    let total = 0;

    for (const socio of socios) {
        if (socio.estado === "vencida"){
            total+= socio.cuotaMensual;
        }
    }
    return total;
}