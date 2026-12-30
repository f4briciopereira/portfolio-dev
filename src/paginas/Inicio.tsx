import { motion } from "motion/react";
import type { ReactNode } from "react";
import { Abertura } from "../componentes/Abertura";
import { Palavras, Surgir } from "../componentes/Animados";
import { CartaoDoProjeto } from "../componentes/CartaoDoProjeto";
import { Contatos } from "../componentes/Contatos";
import { Estudos } from "../componentes/Estudos";
import { Formacao } from "../componentes/Formacao";
import { Tecnologias } from "../componentes/Tecnologias";
import { servicos } from "../dados/perfil";
import { projetos } from "../dados/projetos";

const cores = ["#d5dcff", "#dff78f", "#e4e6e1"];

export function Inicio() {
  return (
    <>
      <Abertura />

      <Secao id="projetos" titulo="Projetos">
        <div className="mt-10 lg:mt-14">
          {projetos.map((projeto, ordem) => (
            <CartaoDoProjeto key={projeto.id} projeto={projeto} ordem={ordem} />
          ))}
        </div>
      </Secao>

      <Secao id="tecnologias" titulo="Tecnologias">
        <Surgir>
          <p className="mt-7 max-w-[56ch] text-xl leading-normal text-cinza">
            Em preto, as que já estudei. Em cinza, as que estou aprendendo e já usei em projetos, quase todas com ajuda de IA. Escolha uma para saber mais.
          </p>
        </Surgir>
        <Tecnologias />
      </Secao>

      <Secao id="estudos" titulo="Formação">
        <Formacao />
      </Secao>

      <Secao id="materias" titulo="O que já estudei e o que vem depois">
        <Surgir>
          <p className="mt-7 max-w-[56ch] text-xl leading-normal text-cinza">
            Em azul, o que já terminei. Em verde-limão, onde estou agora. Nos projetos, uso IA para ir além do que já estudei.
          </p>
        </Surgir>
        <Estudos />
      </Secao>

      <Secao id="servicos" titulo="Posso ajudar com">
        <dl className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:gap-6">
          {servicos.map((servico, i) => (
            <motion.div
              key={servico.nome}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -12 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ type: "spring", stiffness: 130, damping: 17, delay: i * 0.08 }}
              style={{ background: cores[i % cores.length] }}
              className="flex flex-col justify-between gap-10 rounded-[1.75rem] p-7 lg:min-h-72 lg:p-9"
            >
              <dt className="text-3xl leading-[1.08] font-bold tracking-[-0.04em] lg:text-5xl">{servico.nome}</dt>
              <dd className="max-w-[44ch] leading-normal">{servico.texto}</dd>
            </motion.div>
          ))}
        </dl>
      </Secao>

      <Contatos />
    </>
  );
}

function Secao({ id, titulo, children }: { id: string; titulo: string; children: ReactNode }) {
  return (
    <section id={id} className="px-[var(--lado)] py-20 lg:py-32">
      <h2 className="max-w-[14ch] text-[clamp(2.75rem,7.4vw,7.5rem)]">
        <Palavras texto={titulo} />
      </h2>
      {children}
    </section>
  );
}
