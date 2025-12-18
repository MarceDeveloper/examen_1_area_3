import { Compra } from '../tipos';

const COMPRAS_KEY = 'compras';

export function guardarCompras(compras: Compra[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(COMPRAS_KEY, JSON.stringify(compras));
}

export function cargarCompras(): Compra[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(COMPRAS_KEY);
  return data ? JSON.parse(data) : [];
}

export function eliminarCompra(id: string): void {
  const compras = cargarCompras();
  const nuevasCompras = compras.filter(compra => compra.id !== id);
  guardarCompras(nuevasCompras);
}