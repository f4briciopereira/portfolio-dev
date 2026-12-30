import { useState } from "react";
import { contatos } from "../dados/perfil";
import { Palavras, Surgir } from "./Animados";
import { botao } from "./Botao";

const redes = [
  { nome: "LinkedIn", endereco: contatos.linkedin },
  { nome: "GitHub", endereco: contatos.github },
  { nome: "Instagram", endereco: contatos.instagram },
].filter((rede) => rede.endereco);

export function Contatos() {
  const [aviso, setAviso] = useState("");

  async function copiar() {
    try {
      await navigator.clipboard.writeText(contatos.email);
      setAviso("E-mail copiado");
    } catch {
      setAviso("Não deu para copiar. Selecione o e-mail e copie.");
    }
  }

  return (
    <section id="contato" className="rounded-t-[2.5rem] bg-azul px-[var(--lado)] pt-24 pb-16 text-white lg:pt-36 lg:pb-24">
      <h2 className="text-[clamp(3.4rem,12.2vw,13rem)] leading-[0.92]! tracking-[-0.06em]!">
        <Palavras texto="Vamos conversar?" />
      </h2>
      <Surgir atraso={0.15} className="mt-10 lg:mt-14">
        <p className="text-xl">Para vaga, projeto ou dúvida, o caminho mais rápido é o e-mail.</p>
        <a
          href={`mailto:${contatos.email}`}
          className="mt-4 inline-block text-[clamp(1.25rem,4.6vw,3.4rem)] leading-tight font-bold tracking-[-0.04em] break-all transition-transform duration-500 ease-out hover:translate-x-3"
        >
          {contatos.email}
        </a>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <button type="button" onClick={copiar} className={botao.limao}>
            Copiar e-mail
          </button>
          {redes.map((rede) => (
            <a key={rede.nome} href={rede.endereco} className={botao.vidro}>
              {rede.nome}
            </a>
          ))}
          <span role="status">{aviso}</span>
        </div>
      </Surgir>
    </section>
  );
}
