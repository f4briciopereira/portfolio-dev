import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Link } from "react-router";
import type { Projeto } from "../dados/projetos";
import { Imagem } from "./Animados";
import { botao } from "./Botao";
import { Etiquetas } from "./Etiquetas";
import { Simulador } from "./Simulador";

/** Um cartão que gruda no topo e encolhe enquanto o próximo passa por cima. */
export function CartaoDoProjeto({ projeto, ordem }: { projeto: Projeto; ordem: number }) {
  const cartao = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: cartao, offset: ["start start", "end start"] });
  const tamanho = useTransform(scrollYProgress, [0, 1], [1, 0.93]);

  return (
    <div ref={cartao} className="empilha pb-5 lg:pb-8" style={{ "--ordem": ordem } as React.CSSProperties}>
      <motion.article
        style={{ scale: tamanho, background: projeto.cor }}
        className="grid origin-top items-center gap-8 rounded-[1.75rem] p-6 sm:p-10 lg:min-h-[35rem] lg:grid-cols-[5fr_6fr] lg:gap-14 lg:p-14"
      >
        <div>
          <h3 className="text-[clamp(2.5rem,5.2vw,5rem)]">{projeto.nome}</h3>
          <p className="mt-5 mb-6 text-xl leading-normal">{projeto.resumo}</p>
          <Etiquetas tecnologias={projeto.tecnologias} />
          <Link to={`/projetos/${projeto.id}`} className={`mt-8 ${botao.cheio}`}>
            Conhecer o projeto
          </Link>
        </div>
        {projeto.id === "alcada" ? (
          <Simulador />
        ) : (
          <Imagem src={projeto.imagem} alt={projeto.descricaoDaImagem} />
        )}
      </motion.article>
    </div>
  );
}
