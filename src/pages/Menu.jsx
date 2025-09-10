import { motion } from "framer-motion";
import { useCartStore } from "../store/cart";
import products from "../data/products"; // ✅ usa la data centralizada

export default function Menu() {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <section className="min-h-screen bg-gradient-to-b from-white to-gray-50 px-6 py-12">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-semibold text-center text-taypaBrown mb-12"
      >
        Nuestro Menú
      </motion.h1>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {products.map((p, idx) => (
          <motion.div
            key={p.id}
            className="bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-lg transition flex flex-col overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.15 }}
          >
            {/* Imagen */}
            <div className="relative">
              <img
                src={p.image}
                alt={p.name}
                className="h-40 w-full object-cover"
              />
              <span className="absolute top-3 left-3 bg-taypaRed text-white text-xs px-3 py-1 rounded-full shadow-md">
                {p.category || "Plato"}
              </span>
            </div>

            {/* Info */}
            <div className="p-4 flex flex-col flex-grow">
              <h2 className="text-lg font-semibold text-taypaBrown mb-1">
                {p.name}
              </h2>
              <p className="text-sm text-taypaBrown/70 flex-grow">
                {p.description}
              </p>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-taypaRed font-bold text-lg">
                  S/ {p.price.toFixed(2)}
                </span>
                <button
                  onClick={() => addToCart(p)}
                  className="bg-taypaRed text-white text-sm px-4 py-2 rounded-md hover:bg-taypaGold hover:text-taypaBrown transition"
                >
                  Agregar
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
