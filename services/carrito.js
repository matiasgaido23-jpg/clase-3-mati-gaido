export const calcularTotal = productos =>
  productos
    .filter(p => p.stock > 0)
    .reduce((acum, p) => acum + p.precio, 0);

export { formatearPrecio } from '../catalogo.js';
