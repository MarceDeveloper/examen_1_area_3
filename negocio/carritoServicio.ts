import { Carrito, CarritoItem, Producto, Compra } from '../tipos';
import { obtenerProductos } from '../data/productos';
import { cargarCarrito, guardarCarrito, vaciarCarrito as vaciarCarritoData } from '../data/carritoData';
import { cargarCompras, guardarCompras, eliminarCompra as eliminarCompraData } from '../data/comprasData';

export function obtenerCarrito(): Carrito {
  return cargarCarrito();
}

export function agregarProducto(idProducto: number, cantidad: number): void {
  const productos = obtenerProductos();
  const producto = productos.find(p => p.id === idProducto);
  if (!producto) return;

  const carrito = cargarCarrito();
  const itemExistente = carrito.items.find(item => item.producto.id === idProducto);
  if (itemExistente) {
    itemExistente.cantidad += cantidad;
  } else {
    carrito.items.push({ producto, cantidad });
  }
  guardarCarrito(carrito);
}

export function quitarProducto(idProducto: number): void {
  const carrito = cargarCarrito();
  carrito.items = carrito.items.filter(item => item.producto.id !== idProducto);
  guardarCarrito(carrito);
}

export function vaciarCarrito(): void {
  vaciarCarritoData();
}

export function calcularTotal(carrito: Carrito): number {
  return carrito.items.reduce((total, item) => total + item.producto.precio * item.cantidad, 0);
}

export function calcularDescuento(total: number): number {
  if (total > 200) {
    return total * 0.1;
  } else if (total > 100) {
    return total * 0.05;
  }
  return 0;
}

export function calcularTotalConDescuento(carrito: Carrito): number {
  const total = calcularTotal(carrito);
  const descuento = calcularDescuento(total);
  return total - descuento;
}

export function realizarCompra(): void {
  const carrito = cargarCarrito();
  if (carrito.items.length === 0) return;

  const total = calcularTotalConDescuento(carrito);
  const compra: Compra = {
    id: Date.now().toString(),
    fecha: new Date().toISOString(),
    carrito: { ...carrito },
    total,
  };

  const compras = cargarCompras();
  compras.push(compra);
  guardarCompras(compras);

  guardarCarrito({ items: [] });
}

export function obtenerListaCompras(): Compra[] {
  return cargarCompras();
}

export function eliminarCompra(id: string): void {
  eliminarCompraData(id);
}