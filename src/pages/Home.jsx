import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="overflow-hidden bg-white">
      {/* Hero */}
      <section className="relative min-h-[80vh] flex flex-col items-center justify-center px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl w-full">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-left"
          >
            <h1 className="text-4xl md:text-6xl font-title text-taypaBrown mb-6 leading-tight">
              El auténtico sabor del{" "}
              <span className="text-taypaRed font-bold">Chifa Peruano</span>
            </h1>
            <p className="text-lg md:text-xl text-taypaBrown/80 max-w-lg mb-10">
              Tradición oriental fusionada con el corazón peruano. Platos
              preparados con dedicación y servidos con excelencia.
            </p>
            <div className="flex gap-4 justify-center md:justify-start">
              <Link
                to="/menu"
                className="bg-taypaRed text-white text-lg px-8 py-3 rounded-md hover:bg-taypaGold hover:text-taypaBrown transition shadow"
              >
                Ver Menú
              </Link>
              <Link
                to="/checkout"
                className="border-2 border-taypaRed text-taypaRed hover:bg-taypaRed hover:text-white text-lg px-8 py-3 rounded-md transition"
              >
                Ir al Carrito
              </Link>
            </div>
          </motion.div>

          <motion.img
            src="/images/imagenprincipal.png"
            alt="Plato Chifa"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="object-contain w-full h-96 md:h-[30rem]"
          />
        </div>
      </section>

      {/* Bloque piel suave */}
      <section className="py-24 px-6 bg-[#FDF1E5]">
        <div className="max-w-6xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-taypaBrown">
            ¿Por qué elegir Taypa?
          </h2>
          <p className="text-taypaBrown/70 mt-4 max-w-2xl mx-auto">
            Más que un restaurante, una experiencia gastronómica de confianza y
            tradición.
          </p>
        </div>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {[
            {
              title: "Calidad Premium",
              desc: "Ingredientes frescos y seleccionados para ofrecer lo mejor.",
              icon: "🥇",
            },
            {
              title: "Sabor Auténtico",
              desc: "La verdadera esencia del chifa con un toque peruano único.",
              icon: "🥢",
            },
            {
              title: "Atención Confiable",
              desc: "Un servicio seguro, rápido y pensado para ti.",
              icon: "🤝",
            },
          ].map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white border border-taypaGold rounded-lg p-10 flex flex-col items-center text-center shadow hover:shadow-lg transition"
            >
              <div className="text-5xl mb-4">{b.icon}</div>
              <h3 className="text-xl font-semibold text-taypaBrown mb-3">
                {b.title}
              </h3>
              <p className="text-sm text-taypaBrown/70">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA final en TaypaRed */}
      <section className="py-28 px-6 bg-taypaRed">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="max-w-3xl mx-auto text-center text-white"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-taypaGold">
            Haz tu pedido con nosotros
          </h2>
          <p className="text-lg mb-10 text-white/90">
            Calidad, confianza y el sabor que nos distingue. Taypa es tu mejor
            elección en chifa.
          </p>
          <Link
            to="/menu"
            className="bg-white text-taypaRed px-12 py-4 rounded-md text-lg font-semibold hover:bg-taypaGold hover:text-taypaBrown transition"
          >
            Ordenar Ahora
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
