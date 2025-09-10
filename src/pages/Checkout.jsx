import { useCartStore } from "../store/cart"; // ✅ named import
import { Link } from "react-router-dom";

export default function Checkout() {
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="min-h-screen bg-white px-6 py-12">
      <h1 className="text-3xl md:text-4xl font-semibold text-center text-taypaBrown mb-12">
        Checkout
      </h1>

      {cart.length === 0 ? (
        <div className="text-center text-taypaBrown">
          <p className="mb-4">Tu carrito está vacío.</p>
          <Link
            to="/menu"
            className="bg-taypaRed text-white px-6 py-2 rounded-md hover:bg-taypaGold hover:text-taypaBrown transition"
          >
            Ver Menú
          </Link>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-6">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border-b border-gray-200 pb-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-md"
                />
                <div>
                  <h2 className="text-lg font-semibold text-taypaBrown">
                    {item.name}
                  </h2>
                  <p className="text-sm text-gray-500">
                    Cantidad: {item.quantity}
                  </p>
                  <p className="text-sm text-gray-500">
                    Precio: S/ {item.price.toFixed(2)}
                  </p>
                </div>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 hover:text-red-700 text-sm"
              >
                Eliminar
              </button>
            </div>
          ))}

          <div className="flex justify-between items-center text-lg font-semibold text-taypaBrown">
            <span>Total:</span>
            <span>S/ {total.toFixed(2)}</span>
          </div>

          <div className="flex gap-4">
            <button
              onClick={clearCart}
              className="bg-gray-200 text-taypaBrown px-6 py-2 rounded-md hover:bg-gray-300 transition"
            >
              Vaciar Carrito
            </button>
            <button className="bg-taypaRed text-white px-6 py-2 rounded-md hover:bg-taypaGold hover:text-taypaBrown transition">
              Finalizar Compra
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
