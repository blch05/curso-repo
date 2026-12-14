import fs from "node:fs";

type Categoria =
  | "almacen"
  | "lacteos"
  | "bebidas"
  | "limpieza"
  | "panaderia";

interface Producto {
  id: number;
  nombre: string;
  categoria: Categoria;
  precio: number;
  stock: number;
  activo: boolean;
}

const texto: string = fs.readFileSync(
  "./datos.json",
  "utf-8"
);

const productos: Producto[] =
  JSON.parse(texto) as Producto[];

const filtrarPorCategoria = (
  lista: Producto[],
  categoria: Categoria
): Producto[] => {
  return lista.filter(
    (p) => p.categoria === categoria
  );
};

const filtrarPorRangoPrecio = (
  lista: Producto[],
  min: number,
  max: number
): Producto[] => {
  return lista.filter(
    (p) =>
      p.precio >= min &&
      p.precio <= max
  );
};

const buscarPorId = (
  lista: Producto[],
  id: number
): Producto | undefined => {
  return lista.find(
    (p) => p.id === id
  );
};

const actualizarPrecios = (
  lista: Producto[],
  porcentaje: number
): Producto[] => {
  return lista.map((p) => ({
    ...p,
    precio: Math.round(
      p.precio *
        (1 + porcentaje / 100)
    ),
  }));
};

const valorInventarioActivo = (
  lista: Producto[]
): number => {
  let total: number = 0;

  lista.forEach((p) => {
    if (p.activo) {
      total +=
        p.precio * p.stock;
    }
  });

  return total;
};

const obtenerBajoStock = (
  lista: Producto[]
): Producto[] => {
  return lista.filter(
    (p) => p.stock <= 5
  );
};

console.log(
  "Productos cargados:",
  productos.length
);
console.log(
  "Productos de almacen:",
  filtrarPorCategoria(
    productos,
    "almacen"
  ).length
);

console.log(
  "Productos entre $1000 y $2500:",
  filtrarPorRangoPrecio(
    productos,
    1000,
    2500
  ).length
);

const producto9 =
  buscarPorId(
    productos,
    9
  );

if (producto9) {
  console.log(
    "ID 9:",
    producto9.nombre
  );
}

const producto999 =
  buscarPorId(
    productos,
    999
  );

if (producto999) {
  console.log(producto999.nombre);
} else {
  console.log(
    "No existe producto con ID 999"
  );
}
const aumento =
  actualizarPrecios(
    productos,
    10
  );

console.log(
  "Precio original:",
  productos[0].precio
);

console.log(
  "Precio actualizado:",
  aumento[0].precio
);

console.log(
  "Valor inventario activo:",
  valorInventarioActivo(
    productos
  )
);

console.log(
  "Productos con bajo stock:",
  obtenerBajoStock(
    productos
  ).length
);