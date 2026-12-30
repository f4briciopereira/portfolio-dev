import { Link } from "react-router";
import { botao } from "../componentes/Botao";

export function NaoEncontrada() {
  return (
    <section className="flex min-h-svh flex-col items-start justify-center px-[var(--lado)]">
      <h1 className="text-[clamp(2.75rem,8vw,7rem)]">Esta página não existe</h1>
      <p className="mt-6 mb-9 text-xl">O endereço pode ter mudado ou ter sido digitado errado.</p>
      <Link to="/" className={botao.cheio}>
        Voltar ao início
      </Link>
    </section>
  );
}
