import { Producto } from '../tipos';

interface ProductoCardProps {
  producto: Producto;
  onAgregar: (id: number) => void;
}

export default function ProductoCard({ producto, onAgregar }: ProductoCardProps) {
  return (
    <div className="border p-4 rounded shadow">
      <h3 className="text-lg font-bold">{producto.nombre}</h3>
      <p className="text-gray-600">${producto.precio}</p>
      <button
        onClick={() => onAgregar(producto.id)}
        className="mt-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Agregar al carrito
      </button>
    </div>
  );
}