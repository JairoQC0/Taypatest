import { ShoppingCartIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import { useCartStore } from "../store/cart";

export default function Navbar() {
  const cart = useCartStore((state) => state.cart);
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-taypaRed text-white flex items-center justify-between px-10 py-6 shadow-md">
      <Link to="/" className="flex items-center">
        <img
          src="/images/logo.png"
          alt="Taypa Logo"
          className="h-20 w-auto object-contain"
        />
      </Link>

      <div className="hidden md:flex gap-10 items-center text-lg font-medium">
        <Link to="/" className="hover:text-taypaGold transition">
          Inicio
        </Link>
        <Link to="/menu" className="hover:text-taypaGold transition">
          Menú
        </Link>
        <Link to="/about" className="hover:text-taypaGold transition">
          Sobre Nosotros
        </Link>
        <Link to="/contact" className="hover:text-taypaGold transition">
          Contacto
        </Link>
        <Link to="/reservas" className="hover:text-taypaGold transition">
          Reservas
        </Link>
      </div>

      <div className="flex items-center gap-6">
        <Link to="/checkout" className="relative">
          <ShoppingCartIcon className="h-9 w-9" />
          {count > 0 && (
            <span className="absolute -top-2 -right-3 bg-taypaGold text-taypaBrown text-sm font-bold px-2 py-0.5 rounded-full">
              {count}
            </span>
          )}
        </Link>
        <Link
          to="/menu"
          className="bg-taypaGold text-taypaBrown px-5 py-2 rounded-md font-semibold hover:bg-white hover:text-taypaRed transition"
        >
          Ordenar Ahora
        </Link>
      </div>
    </nav>
  );
}
