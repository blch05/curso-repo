# Semana 2 — Funciones Tipadas, Interfaces, Arrays y JSON

## Objetivo
Escribir **funciones puras tipadas** en TypeScript, modelar datos con `interface` y *union types* modernos (**sin `enum`**), leer archivos `JSON` reales desde Node.js (`fs.readFileSync` + `JSON.parse`) y dominar `.map()`, `.filter()`, `.find()` y `.forEach()`.

## Diccionario de la Industria
- Estructuras de datos, `interface` y `type` (*union types*, ej. `'pendiente' | 'completado'`)
- **Paso por valor vs. paso por referencia** y mutabilidad vs. inmutabilidad
- `JSON` (*JavaScript Object Notation*) vs. objeto en memoria

## Recursos Permitidos
- [TypeScript Handbook — Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html)
- [MDN — Métodos de Array](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array)

## Reglas Técnicas de esta Semana
- **Modelado estricto:** usar `interface` y `type` (*union types*) — **cero `any` y cero `enum`**.
- **Tipos explícitos** en parámetros y valores de retorno de cada función (ej. `: Producto[]`, `: Producto | undefined`, `: number`, `: void`).
- **Usar `const` por defecto** y `let` solo cuando el valor cambie (prohibido `var`). Usar siempre `===` / `!==`.
- **Inmutabilidad:** ninguna función puede modificar el array `productos` ni los objetos originales. Al actualizar precios con `.map()`, clonar cada objeto con `{ ...p, precio: ... }`.
- **Cero errores en VS Code:** recordá que Node.js LTS borra los tipos al ejecutar (*type stripping*). Antes de hacer commit, verificá que VS Code no muestre ningún subrayado rojo *(única excepción: si VS Code te marca `"node:fs"` por falta de `@types/node`, `node index.ts` corre igual; opcionalmente podés correr `npm init -y && npm i -D @types/node` **dentro** de tu carpeta `semana-02/` — `.gitignore` ya ignora `node_modules/`)*.

### Cómo ejecutar tu archivo desde la terminal
Parate dentro de tu carpeta de entrega (asegurándote de que `datos.json` esté en esa misma carpeta) y corré `index.ts` con `node`:
```bash
cd entregas/<tu-usuario-github>/semana-02
node index.ts
```

## Consigna (Entregable 2)
Trabajá dentro de `entregas/<tu-usuario-github>/semana-02/`:

1. Copiá el archivo [`datos.json`](./datos.json) provisto en esta carpeta (30 registros reales de un comercio con `id`, `nombre`, `categoria`, `precio`, `stock`, `activo`).
2. En `index.ts`, definí `type Categoria` (`"almacen" | "lacteos" | "bebidas" | "limpieza" | "panaderia"`) e `interface Producto` — **sin usar `enum` ni `any`**.
3. Leé `datos.json` usando `import fs from "node:fs"`, `fs.readFileSync("./datos.json", "utf-8")` y `JSON.parse(...) as Producto[]`.
4. Implementá **funciones puras tipadas** para:
   - **Filtrar por categoría** y **filtrar por rango de precio** (`min` y `max`) usando `.filter()`.
   - **Buscar un producto por `id`** devolviendo `Producto | undefined` usando `.find()` *(al probarla, mostrá un caso existente, ej. ID `9`, y uno inexistente, ej. ID `999`, manejando el `undefined` con `if`)*.
   - **Devolver un nuevo array con precios actualizados** en un porcentaje dado **sin mutar el array original** usando `.map()` + spread `{ ...p }` *(comprobá con `console.log` que el precio en `productos[0]` no cambió)*.
   - **Calcular el valor total del inventario activo** (`activo === true`, sumando `precio * stock` con `.forEach()` o bucle).
   - **Listar productos con bajo stock** (`stock <= 5`; *nota: `datos.json` incluye 2 productos inactivos con `stock: 0`, podés aclarar si filtrás todos o solo los activos con `p.activo && p.stock <= 5`*).

> **Nota sobre Git:** Subí tus avances en **al menos 2 o 3 commits separados** con mensajes descriptivos. Sugerencia:
> - Commit 1: `feat: definir tipos y lectura de datos.json`
> - Commit 2: `feat: funciones de filtrado y busqueda por id`
> - Commit 3: `feat: actualizacion de precios e inventario activo`

## Cómo entregarla
1. Actualizá tu fork (`Sync fork` en GitHub + `git checkout main` + `git pull origin main`).
2. Creá la rama `entrega/semana-02` (`git checkout -b entrega/semana-02`).
3. Trabajá solo en `entregas/<tu-usuario-github>/semana-02/`.
4. Abrí el Pull Request con título claro (ej. `Entrega Semana 2`) antes del **jueves a las 23:59** siguiendo [`docs/flujo-entregas.md`](../../docs/flujo-entregas.md), completando la declaración honesta de uso de IA y verificando que **`evaluar-pr` quede en verde**.
