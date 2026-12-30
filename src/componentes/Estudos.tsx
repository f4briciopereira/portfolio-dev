import { motion } from "motion/react";
import { estudos } from "../dados/perfil";

const aparencia = {
  feito: "bg-azul text-white",
  agora: "bg-limao text-tinta",
  depois: "bg-white text-cinza",
};

const inclinacao = [-5, 4, -3, 5, -4, 3, -5];

/** As matérias caem na tela uma por uma. A atual balança de leve. */
export function Estudos() {
  return (
    <ul className="mt-12 flex flex-wrap gap-3 lg:mt-16 lg:gap-4">
      {estudos.map((estudo, i) => (
        <motion.li
          key={estudo.nome}
          initial={{ opacity: 0, y: -70, rotate: inclinacao[i % inclinacao.length]! * 3 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          whileHover={{ rotate: inclinacao[i % inclinacao.length], scale: 1.04 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ type: "spring", stiffness: 170, damping: 13, delay: i * 0.07 }}
          className={`rounded-3xl px-6 py-5 lg:px-9 lg:py-7 ${aparencia[estudo.fase]}`}
        >
          <strong className="block text-[clamp(1.75rem,4vw,3.6rem)] leading-none font-bold tracking-[-0.045em]">{estudo.nome}</strong>
          <span className="mt-2.5 block text-base leading-tight">{estudo.detalhe}</span>
        </motion.li>
      ))}
    </ul>
  );
}
