import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";

const secoes = ["Projetos", "Estudos", "Serviços", "Contato"];
const semAcento = (texto: string) => texto.normalize("NFD").replace(/[^a-zA-Z]/g, "").toLowerCase();

export function Topo() {
  const { scrollY } = useScroll();
  const [escondido, setEscondido] = useState(false);

  // Some ao descer e volta ao subir, para dar espaço ao conteúdo.
  useMotionValueEvent(scrollY, "change", (atual) => {
    const anterior = scrollY.getPrevious() ?? 0;
    if (Math.abs(atual - anterior) > 4) setEscondido(atual > anterior && atual > 300);
  });

  return (
    <motion.header
      animate={{ y: escondido ? "-150%" : 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      onFocus={() => setEscondido(false)}
      className="fixed inset-x-0 top-3 z-40 mx-auto flex w-max max-w-[calc(100vw-1.5rem)] items-center gap-1 rounded-2xl bg-white p-1.5 shadow-[0_6px_24px_rgb(15_18_25/0.1)] max-sm:text-[0.95rem] max-[23rem]:gap-0 max-[23rem]:text-sm"
    >
      <Link
        to="/"
        aria-label="Início"
        className="rounded-xl px-3.5 py-2 font-bold max-[23rem]:hidden transition-colors duration-200 hover:bg-limao max-sm:px-2.5 max-[23rem]:px-2"
      >
        FP
      </Link>
      <nav aria-label="Seções" className="flex">
        {secoes.map((secao) => (
          <Link
            key={secao}
            to={`/#${semAcento(secao)}`}
            className="rounded-xl px-3.5 py-2 transition-colors duration-200 hover:bg-limao max-sm:px-2.5 max-[23rem]:px-2"
          >
            {secao}
          </Link>
        ))}
      </nav>
    </motion.header>
  );
}
