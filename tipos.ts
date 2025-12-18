export interface Producto {
  id: number;
  nombre: string;
  precio: number;
}

export interface CarritoItem {
  producto: Producto;
  cantidad: number;
}

export interface Carrito {
  items: CarritoItem[];
}

export interface Compra {
  id: string;
  fecha: string;
  carrito: Carrito;
  total: number;
}