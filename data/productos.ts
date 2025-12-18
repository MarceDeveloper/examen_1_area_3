import { Producto } from '../tipos';

const productos: Producto[] = [
  { id: 1, nombre: 'Laptop', precio: 1500 },
  { id: 2, nombre: 'Mouse', precio: 50 },
  { id: 3, nombre: 'Teclado', precio: 100 },
  { id: 4, nombre: 'Monitor', precio: 300 },
];

export function obtenerProductos(): Producto[] {
  return productos;
}