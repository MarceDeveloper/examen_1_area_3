'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { obtenerProductos } from '../negocio/productosServicio';
import { obtenerCarrito, agregarProducto, calcularTotalConDescuento, realizarCompra, quitarProducto, vaciarCarrito } from '../negocio/carritoServicio';
import ProductoCard from './ProductoCard';
import CarritoView from './CarritoView';
import { Carrito } from '../tipos';

export default function PaginaProductos() {
  const productos = obtenerProductos();
  const [carrito, setCarrito] = useState<Carrito>({ items: [] });

  useEffect(() => {
    setCarrito(obtenerCarrito());
  }, []);

  const handleAgregar = (id: number) => {
    agregarProducto(id, 1);
    setCarrito(obtenerCarrito());
  };

  const totalConDescuento = calcularTotalConDescuento(carrito);

  const handleRealizarCompra = () => {
    realizarCompra();
    setCarrito({ items: [] });
  };

  const handleUpdateCarrito = () => {
    setCarrito(obtenerCarrito());
  };

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">Plataforma de E-commerce</h1>
      <Link href="/compras" className="text-blue-500 underline mb-4 block">Ver Compras</Link>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Productos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {productos.map((producto) => (
              <ProductoCard key={producto.id} producto={producto} onAgregar={handleAgregar} />
            ))}
          </div>
        </div>
        <div>
          <CarritoView carrito={carrito} totalConDescuento={totalConDescuento} onUpdate={handleUpdateCarrito} />
          {carrito.items.length > 0 && (
            <button
              onClick={handleRealizarCompra}
              className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Realizar Compra
            </button>
          )}
        </div>
      </div>
    </div>
  );
}