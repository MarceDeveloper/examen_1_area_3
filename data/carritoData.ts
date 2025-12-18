import { Carrito } from '../tipos';

const CARRITO_KEY = 'carrito';

export function guardarCarrito(carrito: Carrito): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(CARRITO_KEY, JSON.stringify(carrito));
}

export function cargarCarrito(): Carrito {
  if (typeof window === 'undefined') return { items: [] };
  const data = localStorage.getItem(CARRITO_KEY);
  return data ? JSON.parse(data) : { items: [] };
}

export function vaciarCarrito(): void {
  guardarCarrito({ items: [] });
}