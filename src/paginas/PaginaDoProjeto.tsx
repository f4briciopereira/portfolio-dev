import { useEffect, type ReactNode } from "react";
import { Link, useParams } from "react-router";
import { Imagem, Palavras, Surgir } from "../componentes/Animados";
import { Etiquetas } from "../componentes/Etiquetas";
import { LinksDoProjeto } from "../componentes/LinksDoProjeto";
import { Simulador } from "../componentes/Simulador";
import { buscarProjeto, projetos } from "../dados/projetos";
import { NaoEncontrada } from "./NaoEncontrada";

const tituloDoSite = document.title;

export function PaginaDoProjeto() {
  const projeto = buscarProjeto(useParams().id);

  useEffect(() => {
    if (projeto) document.title = `${projeto.nome}, por Fabrício Pereira`;
    return () => {
      document.title = tituloDoSite;
    };
  }, [projeto]);

  if (!projeto) return <NaoEncontrada />;
  const proximo = projetos[(projetos.indexOf(projeto) + 1) % projetos.length]!;

  return (
    // A key faz a página montar de novo, com as animações, ao ir de um projeto para outro.
    <article key={projeto.id}>
      <header style={{ background: projeto.cor }} className="rounded-b-[2.5rem] px-[var(--lado)] pt-32 pb-16 lg:pt-36 lg:pb-24">
        <h1 className="text-[clamp(3.2rem,11vw,11.5rem)] leading-[0.94]! tracking-[-0.06em]!">
          <Palavras texto={projeto.nome} atraso={0.35} />
        </h1>
        <div className="mt-10 grid items-center gap-12 lg:grid-cols-[5fr_6fr] lg:gap-16">
          <Surgir atraso={0.5}>
            <p className="text-2xl leading-snug">{projeto.resumo}</p>
            <p className="mt-4 text-base">{projeto.credito}</p>
            <LinksDoProjeto projeto={projeto} />
          </Surgir>
          <Surgir atraso={0.6}>
            <Imagem src={projeto.imagem} alt={projeto.descricaoDaImagem} />
          </Surgir>
        </div>
      </header>

      <div className="grid gap-20 px-[var(--lado)] py-20 lg:gap-28 lg:py-32">
        <Bloco titulo="Sobre">
          <Surgir>
            <p className="max-w-[54ch] text-2xl leading-relaxed">{projeto.sobre}</p>
          </Surgir>
          <Surgir atraso={0.1} className="mt-8">
            <Etiquetas tecnologias={projeto.tecnologias} />
          </Surgir>
        </Bloco>

        <Bloco titulo="Como funciona">
          <ol className="grid gap-3">
            {projeto.comoFunciona.map((passo, ordem) => (
              <li key={passo}>
                <Surgir atraso={ordem * 0.06} className="flex gap-5 rounded-2xl bg-white p-5 lg:p-6">
                  <span aria-hidden="true" className="text-2xl leading-tight font-bold text-cinza tabular-nums">
                    {ordem + 1}
                  </span>
                  <p className="text-xl leading-snug">{passo}</p>
                </Surgir>
              </li>
            ))}
          </ol>
        </Bloco>

        {projeto.id === "alcada" && (
          <Bloco titulo="Experimente">
            <Surgir className="max-w-xl">
              <Simulador />
            </Surgir>
          </Bloco>
        )}

        <Bloco titulo="Decisões">
          <dl className="grid gap-9">
            {projeto.decisoes.map((decisao) => (
              <Surgir key={decisao.titulo}>
                <dt className="text-2xl leading-tight font-bold tracking-tight">{decisao.titulo}</dt>
                <dd className="mt-2 max-w-[56ch] text-xl leading-normal text-cinza">{decisao.texto}</dd>
              </Surgir>
            ))}
          </dl>
        </Bloco>
      </div>

      <Link
        to={`/projetos/${proximo.id}`}
        style={{ background: proximo.cor }}
        className="group block rounded-t-[2.5rem] px-[var(--lado)] py-14 lg:py-20"
      >
        Próximo projeto
        <strong className="mt-2 block text-[clamp(2.5rem,8vw,8rem)] leading-none font-bold tracking-[-0.05em] transition-transform duration-500 ease-out group-hover:translate-x-5">
          {proximo.nome}
        </strong>
      </Link>
    </article>
  );
}

function Bloco({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="grid gap-7 lg:grid-cols-[1fr_2fr] lg:gap-16">
      <h2 className="text-4xl lg:text-5xl">
        <Palavras texto={titulo} />
      </h2>
      <div>{children}</div>
    </section>
  );
}
