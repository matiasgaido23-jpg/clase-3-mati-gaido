import { PRODUCTOS_MOCK } from './db/datos.js';
const productos = PRODUCTOS_MOCK;

export const formatearPrecio = precio => '$' + precio.toLocaleString('es-AR');

const primerProducto = productos[0];
const { nombre, precio, stock } = primerProducto;

const nombres = productos.map(p => p.nombre);
console.log('Nombres:', nombres);

const conStock = productos.filter(p => p.stock > 0);
console.log('Con stock:', conStock.length, 'productos');
