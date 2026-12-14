import fs from "node:fs";

type Categoria = "almacen" | "lacteos" | "bebidas" | "limpieza" | "panaderia";

interface Producto {
    id: number;
    nombre: string;
    categoria: Categoria;
    precio: number;
    stock: number;
    activo: boolean;
}

const texto: string = fs.readFileSync("./datos.json", "utf-8");

const productos: Producto[] = JSON.parse(texto) as Producto[];

// Filtrando por categoría
const filtrarPorCategoria = (lista: Producto[], cat: Categoria): Producto[] => {
    return lista.filter((p) => p.categoria === cat);
}

// Filtrando por rango de precio
const filtrarPorRangoDePrecio = (lista: Producto[], min: number, max: number): Producto[] => {
    return lista.filter((p) => p.precio >= min && p.precio <= max);
}

// Búsqueda por ID
const buscarPorId = (lista: Producto[], id: number): Producto | undefined => {
    return lista.find((p) => p.id === id);
}

// Actualizando precios
const actualizarPrecios = (lista: Producto[], porcentaje: number): Producto[] => {
    return lista.map((p) => {
        return {
            ...p, precio: Math.round(p.precio * (1 + porcentaje / 100)),
        };
    });
};


// Calculando el valor del inventario activo
const valorInventarioActivo = (lista: Producto[]): number => {
    let total: number = 0;

    lista.forEach((p) => {
        if (p.activo) {
            total += p.precio * p.stock;
        }
    });

    return total;
}

// Listando productos con bajo stock
// Aclaración: Filtro todos, incluyendo los 2 productos con 0 stock.
const listarProductosBajoStock = (lista: Producto[]): Producto[] => {
    return lista.filter((p) => p.stock <= 5);
}

console.log("------- Filtrando por categoría -------\n");
console.log("Bebidas:");
console.log(filtrarPorCategoria(productos, "bebidas"));
console.log("\nLácteos:");
console.log(filtrarPorCategoria(productos, "lacteos"));


console.log("\n------- Filtrando por Rango de precio -------\n");
console.log("Min: $1500 | Max: $4000\n")
console.log(filtrarPorRangoDePrecio(productos, 1500, 4000));


console.log("\n------- Buscando por ID -------\n");
console.log("Buscando ID 9...")
if (buscarPorId(productos, 9)) {
    console.log(`Producto de ID 9 encontrado\n`);
} else {
    console.log("Ese producto no está cargado en la base de datos\n")
}

console.log("Buscando ID 31...")
if (buscarPorId(productos, 31)) {
    console.log(`Producto de ID 31 encontrado\n`);
} else {
    console.log("Ese producto no está cargado en la base de datos\n")
}


console.log("------- Actualizando precios -------\n");
// No cambia el original
console.log(`Precio original: $${productos[0].precio}`);
const conAUmento: Producto[] = actualizarPrecios(productos, 10);
console.log(`Nuevo precio (+10%): $${conAUmento[0].precio}\n`);


console.log("------- Calculando inventario activo -------");
console.log(`Valor del inventario activo: $${valorInventarioActivo(productos)}\n`);


console.log("------- Listando productos con stock bajo -------\n");
console.log(listarProductosBajoStock(productos));