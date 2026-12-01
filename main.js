import { obtenerProductos, obtenerConsumoIA } from './services/api.js';
import { calcularTotal, formatearPrecio } from './services/carrito.js';

async function main() {
  try {
    const productos = await obtenerProductos();
    const [primero] = productos;

    console.log('Primer producto:', primero.nombre);
    console.log('Total disponible:', formatearPrecio(calcularTotal(productos)));
  } catch (err) {
    console.error('Error:', err);
  }
}

async function resumen() {
  try {
    const [productos, modelosIA] = await Promise.all([
      obtenerProductos(),
      obtenerConsumoIA()
    ]);

    const cantidadConStock = productos.filter(p => p.stock > 0).length;
    const totalFormateado = formatearPrecio(calcularTotal(productos));

    console.log('--- RESUMEN NIVEL D ---');
    console.log('Productos con stock:', cantidadConStock);
    console.log('Total carrito:', totalFormateado);
    console.log('Modelos de IA en mock:', modelosIA.length);
  } catch (err) {
    console.error('Error:', err);
  }
}

main();
resumen();
