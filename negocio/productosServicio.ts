import { Producto } from '../tipos';
import { obtenerProductos as obtenerProductosData } from '../data/productos';

export function obtenerProductos(): Producto[] {
  return obtenerProductosData();
}