import { Link } from "react-router-dom";
import {
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";

export default function Footer() {
  return (
    <footer className="bg-taypaBrown text-white py-12 mt-20">
      <div className="max-w-6xl mx-auto px-6 grid gap-12 md:grid-cols-3">
        {/* Logo y descripción */}
        <div>
          <img
            src="/images/logo.png"
            alt="Taypa Logo"
            className="h-20 w-auto mb-4"
          />
          <p className="text-sm text-gray-300 leading-relaxed">
            Taypa es la fusión de tradición oriental y sabor peruano. Platos
            preparados con excelencia y dedicación, servidos siempre con
            calidad.
          </p>
        </div>

        {/* Navegación */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-taypaGold">
            Enlaces rápidos
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-taypaGold transition">
                Inicio
              </Link>
            </li>
            <li>
              <Link to="/menu" className="hover:text-taypaGold transition">
                Menú
              </Link>
            </li>
            <li>
              <Link to="/checkout" className="hover:text-taypaGold transition">
                Carrito
              </Link>
            </li>
            <li>
              <Link to="/contacto" className="hover:text-taypaGold transition">
                Contacto
              </Link>
            </li>
          </ul>
        </div>

        {/* Información de contacto */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-taypaGold">
            Contáctanos
          </h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex items-center gap-2">
              <MapPinIcon className="h-5 w-5 text-taypaGold" />
              <span>Av. Principal 123, Lima - Perú</span>
            </li>
            <li className="flex items-center gap-2">
              <PhoneIcon className="h-5 w-5 text-taypaGold" />
              <span>+51 987 654 321</span>
            </li>
            <li className="flex items-center gap-2">
              <EnvelopeIcon className="h-5 w-5 text-taypaGold" />
              <span>contacto@taypa.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Línea inferior */}
      <div className="border-t border-white/20 mt-12 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Taypa. Todos los derechos reservados.
      </div>
    </footer>
  );
}
