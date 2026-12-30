import type { Projeto } from "../dados/projetos";
import { botao } from "./Botao";

export function LinksDoProjeto({ projeto }: { projeto: Projeto }) {
  if (!projeto.site && !projeto.codigo) return null;
  return (
    <div className="mt-8">
      <p className="flex flex-wrap gap-3">
        {projeto.site && (
          <a href={projeto.site} className={botao.cheio}>
            Abrir o site
          </a>
        )}
        {projeto.codigo && (
          <a href={projeto.codigo} className={botao.claro}>
            Ver o código
          </a>
        )}
      </p>
      {projeto.aviso && <p className="mt-4 text-base">{projeto.aviso}</p>}
    </div>
  );
}
