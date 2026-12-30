import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { PointerEvent } from "react";
import foto from "../../imagens/foto.jpg";
import { contatos } from "../dados/perfil";
import { Fita } from "./Fita";

const saida = [0.16, 1, 0.3, 1] as const;

export function Abertura() {
  const mola = { stiffness: 60, damping: 15 };
  const mouseX = useSpring(useMotionValue(0), mola);
  const mouseY = useSpring(useMotionValue(0), mola);
  // A foto e o círculo verde-limão andam em sentidos opostos, o que dá profundidade.
  const contraX = useTransform(mouseX, (valor) => -valor * 1.6);
  const contraY = useTransform(mouseY, (valor) => -valor * 1.6);

  function mover(evento: PointerEvent) {
    if (evento.pointerType !== "mouse") return;
    mouseX.set((evento.clientX / window.innerWidth - 0.5) * 22);
    mouseY.set((evento.clientY / window.innerHeight - 0.5) * 22);
  }

  return (
    <section onPointerMove={mover} className="overflow-hidden pt-28 pb-6 lg:flex lg:min-h-svh lg:flex-col lg:justify-between lg:pt-28">
      <div className="grid items-center gap-10 px-[var(--lado)] lg:my-auto lg:grid-cols-[1fr_auto] lg:gap-14">
        <div className="max-lg:order-2">
          <h1 aria-label="Fabrício Pereira" className="text-[clamp(3.9rem,min(11.4vw,21vh),12rem)] leading-[0.9]! tracking-[-0.06em]!">
            {["Fabrício", "Pereira"].map((nome, parte) => (
              <span key={nome} aria-hidden="true" className="-mt-[0.14em] -mb-[0.16em] block overflow-hidden py-[0.15em] pr-[0.06em]">
                {[...nome].map((letra, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    initial={{ y: "125%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.95, delay: 0.45 + parte * 0.12 + i * 0.03, ease: saida }}
                  >
                    {letra}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.95, ease: saida }}>
            <p className="mt-9 max-w-[34rem] text-xl leading-normal text-pretty">
              Desenvolvedor full stack em formação. Estudo ADS na Univiçosa, em Viçosa, Minas Gerais, gosto de programação e
              de negócios, e procuro estágio ou vaga júnior.
            </p>
            <a
              href={`mailto:${contatos.email}`}
              className="mt-7 inline-block rounded-xl bg-azul px-7 py-4 font-semibold text-white transition-[scale] duration-200 hover:scale-105 active:scale-95"
            >
              Falar comigo
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 110, damping: 14, delay: 0.55 }}
          className="relative size-[min(68vw,19rem)] lg:mr-[2vw] lg:size-[clamp(18rem,29vw,27rem)]"
        >
          <motion.span
            aria-hidden="true"
            style={{ x: contraX, y: contraY }}
            className="absolute -right-[7%] -bottom-[5%] size-[88%] rounded-full bg-limao"
          />
          <motion.img
            src={foto}
            alt="Foto de Fabrício Pereira"
            width={738}
            height={738}
            style={{ x: mouseX, y: mouseY }}
            className="relative size-full rounded-full object-cover"
          />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 90 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.85, ease: saida }}
        className="mt-12 lg:mt-6"
      >
        <Fita />
      </motion.div>
    </section>
  );
}
