'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { obtenerListaCompras, eliminarCompra } from '../../negocio/carritoServicio';
import { Compra } from '../../tipos';

export default function ComprasPage() {
  const [compras, setCompras] = useState<Compra[]>([]);

  useEffect(() => {
    setCompras(obtenerListaCompras());
  }, []);

  const handleEliminar = (id: string) => {
    eliminarCompra(id);
    setCompras(obtenerListaCompras());
  };

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">Historial de Compras</h1>
      <Link href="/" className="text-blue-500 underline mb-4 block">Volver a Comprar</Link>
      {compras.length === 0 ? (
        <p>No hay compras realizadas</p>
      ) : (
        <div className="space-y-4">
          {compras.map((compra) => (
            <div key={compra.id} className="border p-4 rounded shadow">
              <p><strong>ID:</strong> {compra.id}</p>
              <p><strong>Fecha:</strong> {new Date(compra.fecha).toLocaleString()}</p>
              <p><strong>Total:</strong> ${compra.total.toFixed(2)}</p>
              <h3 className="mt-2 font-semibold">Productos:</h3>
              <ul>
                {compra.carrito.items.map((item, index) => (
                  <li key={index}>
                    {item.producto.nombre} x{item.cantidad} - ${item.producto.precio * item.cantidad}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleEliminar(compra.id)}
                className="mt-2 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                Eliminar Compra
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}