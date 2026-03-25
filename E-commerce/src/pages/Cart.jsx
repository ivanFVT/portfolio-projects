import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cartItems, removeFromCart, clearCart, total } = useCart();

  return (
    <div className="p-6">
      <h2 className="text-3xl font-semibold mb-6 text-center text-gray-800">
        🛒 Carrito de compras
      </h2>

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">
          Tu carrito está vacío.
        </p>
      ) : (
        <>
          <div className="space-y-4 max-w-3xl mx-auto">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white p-4 rounded-lg shadow"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-800">{item.name}</h3>
                    <p className="text-gray-500 text-sm">
                      Cantidad: {item.quantity}
                    </p>
                    <p className="font-medium text-blue-600">
                      ${(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700 font-medium"
                >
                  Eliminar
                </button>
              </div>
            ))}
          </div>

          <div className="mt-8 max-w-3xl mx-auto bg-white p-4 rounded-lg shadow">
            <div className="flex justify-between items-center mb-4">
              <p className="text-xl font-semibold text-gray-800">
                Total: ${total.toLocaleString()}
              </p>
              <button
                onClick={clearCart}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
              >
                Vaciar carrito
              </button>
            </div>
            <button className="w-full bg-green-600 text-white py-3 rounded text-lg hover:bg-green-700 transition">
              Finalizar compra
            </button>
          </div>
        </>
      )}
    </div>
  );
}
