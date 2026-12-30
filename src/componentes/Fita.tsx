import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { useRef } from "react";
import { Link } from "react-router";
import { projetos } from "../dados/projetos";

/** As telas dos projetos passando. Param com o mouse em cima e aceleram com a rolagem. */
export function Fita() {
  const parada = useRef(false);
  const andado = useMotionValue(0);
  const semMovimento = useReducedMotion();
  const { scrollY } = useScroll();
  const velocidade = useSpring(useVelocity(scrollY), { stiffness: 300, damping: 50 });
  // A lista aparece duas vezes. Ao andar metade, volta ao começo sem ninguém perceber.
  const x = useTransform(andado, (valor) => `${-(valor % 50)}%`);

  useAnimationFrame((_, passou) => {
    if (semMovimento || parada.current) return;
    const rolagem = Math.min(9, Math.abs(velocidade.get()) / 250);
    andado.set(andado.get() + (passou / 1000) * (1.3 + rolagem));
  });

  return (
    <div
      className={semMovimento ? "overflow-x-auto" : "overflow-hidden"}
      onPointerEnter={(evento) => (parada.current = evento.pointerType === "mouse")}
      onPointerLeave={() => (parada.current = false)}
      onFocus={() => (parada.current = true)}
      onBlur={() => (parada.current = false)}
    >
      <motion.div style={{ x }} className="flex w-max py-4">
        {[0, 1].map((copia) => (
          <ul key={copia} aria-hidden={copia === 1} className="flex">
            {projetos.map((projeto) => (
              <li key={projeto.id} className="pr-5 lg:pr-6">
                <Link
                  to={`/projetos/${projeto.id}`}
                  tabIndex={copia === 1 ? -1 : undefined}
                  className="group relative block overflow-hidden rounded-2xl transition-transform duration-500 ease-out hover:-translate-y-3"
                >
                  <img
                    src={projeto.imagem}
                    alt={projeto.descricaoDaImagem}
                    className="aspect-[16/10] h-[clamp(13rem,40vh,26rem)] w-auto max-w-none object-cover object-top"
                  />
                  <span className="absolute bottom-3 left-3 rounded-xl bg-white px-4 py-2 font-semibold text-tinta transition-colors duration-200 group-hover:bg-limao">
                    {projeto.nome}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  );
}
