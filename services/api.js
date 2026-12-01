import { PRODUCTOS_MOCK, CONSUMO_IA_MOCK } from '../db/datos.js';

export async function obtenerProductos() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try { resolve(PRODUCTOS_MOCK); }
      catch (err) { reject(err); }
    }, 300);
  });
}

export async function obtenerConsumoIA() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try { resolve(CONSUMO_IA_MOCK); }
      catch (err) { reject(err); }
    }, 300);
  });
}
