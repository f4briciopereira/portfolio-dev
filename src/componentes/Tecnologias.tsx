import { motion } from "motion/react";
import { useRef, useState } from "react";
import { Link } from "react-router";
import { projetos } from "../dados/projetos";
import { grupos, tecnologias } from "../dados/tecnologias";
import { Surgir } from "./Animados";
import { botao } from "./Botao";

/** Os nomes são botões. Ao escolher um, o cartão mostra para que serve e em quais projetos aparece. */
export function Tecnologias() {
  const [nome, setNome] = useState(tecnologias[0]!.nome);
  const cartao = useRef<HTMLDivElement>(null);
  const escolhida = tecnologias.find((t) => t.nome === nome)!;
  const onde = projetos.filter((projeto) => projeto.tecnologias.includes(nome));

  const escolher = (novo: string) => {
    setNome(novo);
    // No celular o cartão fica embaixo dos nomes, então a página desce até ele.
    if (window.innerWidth < 1024) requestAnimationFrame(() => cartao.current?.scrollIntoView?.({ block: "nearest" }));
  };

  return (
    <div className="mt-10 grid items-start gap-10 lg:mt-14 lg:grid-cols-[7fr_5fr] lg:gap-16">
      <div className="grid gap-10 lg:gap-14">
        {grupos.map((grupo) => (
          <Surgir key={grupo.titulo}>
            <h3 className="text-2xl tracking-[-0.03em] text-azul">{grupo.titulo}</h3>
            <ul className="-mx-3 mt-3 flex flex-wrap gap-x-1 gap-y-1 lg:-mx-4">
              {grupo.tecnologias.map((tecnologia) => (
                <li key={tecnologia.nome}>
                  <button
                    type="button"
                    aria-pressed={tecnologia.nome === nome}
                    onClick={() => escolher(tecnologia.nome)}
                    className={`relative cursor-pointer rounded-2xl px-3 py-2 text-[clamp(1.6rem,3.3vw,3rem)] leading-tight font-bold tracking-[-0.045em] transition-colors duration-200 hover:text-azul aria-pressed:text-tinta lg:px-4 ${tecnologia.estudei ? "" : "text-cinza/75"}`}
                  >
                    {tecnologia.nome === nome && (
                      <motion.span
                        layoutId="marca-texto"
                        transition={{ type: "spring", stiffness: 260, damping: 26 }}
                        className="absolute inset-0 rounded-2xl bg-limao"
                      />
                    )}
                    <span className="relative">{tecnologia.nome}</span>
                  </button>
                </li>
              ))}
            </ul>
          </Surgir>
        ))}
      </div>

      <div ref={cartao} aria-live="polite" className="scroll-mb-5 rounded-[1.75rem] bg-white p-7 max-lg:min-h-72 lg:sticky lg:top-24 lg:min-h-80 lg:p-9">
        <motion.div key={nome} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <span
            className={`mb-5 inline-block rounded-xl px-3.5 py-2 text-base leading-tight font-semibold ${escolhida.estudei ? "bg-azul text-white" : "bg-limao text-tinta"}`}
          >
            {escolhida.estudei ? "Já estudei" : "Aprendendo"}
          </span>
          <p className="text-3xl leading-[1.08] font-bold tracking-[-0.04em] lg:text-4xl">{escolhida.nome}</p>
          <p className="mt-4 text-xl leading-normal">{escolhida.uso}</p>
          {onde.length > 0 && (
            <>
              <p className="mt-7 text-cinza">Onde usei</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {onde.map((projeto) => (
                  <li key={projeto.id}>
                    <Link to={`/projetos/${projeto.id}`} className={botao.cheio}>
                      {projeto.nome}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
