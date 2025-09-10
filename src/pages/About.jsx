import { motion } from "framer-motion";

export default function About() {
  return (
    <main className="bg-white min-h-screen">
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-title text-taypaRed text-center mb-8"
        >
          Sobre Nosotros
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-lg text-taypaBrown/80 leading-relaxed max-w-3xl mx-auto text-center"
        >
          En <span className="font-bold text-taypaRed">Taypa</span>, somos más
          que un restaurante: somos un puente entre la tradición oriental y el
          sabor peruano. Nuestra misión es ofrecer una experiencia única, donde
          cada plato cuenta una historia de fusión cultural, calidad y pasión.
        </motion.p>
      </section>
    </main>
  );
}
