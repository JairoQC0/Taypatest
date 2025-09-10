import { motion } from "framer-motion";

export default function Contact() {
  return (
    <main className="bg-white min-h-screen">
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-title text-taypaRed text-center mb-8"
        >
          Contáctanos
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="max-w-xl mx-auto bg-taypaCream p-8 rounded-lg shadow-md"
        >
          <form className="flex flex-col gap-6">
            <input
              type="text"
              placeholder="Tu Nombre"
              className="border border-taypaGold rounded-md p-3"
            />
            <input
              type="email"
              placeholder="Tu Correo"
              className="border border-taypaGold rounded-md p-3"
            />
            <textarea
              placeholder="Escribe tu mensaje..."
              rows="4"
              className="border border-taypaGold rounded-md p-3"
            ></textarea>
            <button
              type="submit"
              className="bg-taypaRed text-white py-3 rounded-md hover:bg-taypaGold hover:text-taypaBrown transition"
            >
              Enviar
            </button>
          </form>
        </motion.div>
      </section>
    </main>
  );
}
