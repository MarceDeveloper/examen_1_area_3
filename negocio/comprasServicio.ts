import { Compra } from '../tipos';
import { cargarCompras, eliminarCompra } from '../data/comprasData';

export function obtenerCompras(): Compra[] {
  return cargarCompras();
}

export function eliminarCompraServicio(id: string): void {
  eliminarCompra(id);
}