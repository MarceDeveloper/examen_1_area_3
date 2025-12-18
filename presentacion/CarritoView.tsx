import { Carrito } from '../tipos';
import { calcularTotal, calcularDescuento, quitarProducto, vaciarCarrito } from '../negocio/carritoServicio';

interface CarritoViewProps {
  carrito: Carrito;
  totalConDescuento: number;
  onUpdate: () => void;
}

export default function CarritoView({ carrito, totalConDescuento, onUpdate }: CarritoViewProps) {
  const totalOriginal = calcularTotal(carrito);
  const descuento = calcularDescuento(totalOriginal);

  const handleQuitar = (id: number) => {
    quitarProducto(id);
    onUpdate();
  };

  const handleVaciar = () => {
    vaciarCarrito();
    onUpdate();
  };

  return (
    <div className="border p-4 rounded shadow">
      <h2 className="text-xl font-bold">Carrito de Compras</h2>
      {carrito.items.length === 0 ? (
        <p>El carrito está vacío</p>
      ) : (
        <>
          <ul>
            {carrito.items.map((item, index) => (
              <li key={index} className="flex justify-between items-center">
                <span>{item.producto.nombre} x{item.cantidad}</span>
                <span>${item.producto.precio * item.cantidad}</span>
                <button
                  onClick={() => handleQuitar(item.producto.id)}
                  className="ml-2 bg-red-500 text-white px-2 py-1 rounded text-sm hover:bg-red-700"
                >
                  Quitar
                </button>
              </li>
            ))}
          </ul>
          <button
            onClick={handleVaciar}
            className="mt-2 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-700"
          >
            Vaciar Carrito
          </button>
        </>
      )}
      <p className="mt-4">Total original: ${totalOriginal.toFixed(2)}</p>
      {descuento > 0 && (
        <p>Descuento: ${descuento.toFixed(2)} ({totalOriginal > 200 ? '10%' : '5%'} por superar los {totalOriginal > 200 ? '200' : '100'} bs)</p>
      )}
      <p className="font-bold">Total a pagar: ${totalConDescuento.toFixed(2)}</p>
    </div>
  );
}