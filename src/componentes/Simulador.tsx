import { AnimatePresence, motion, useSpring, useTransform } from "motion/react";
import { useEffect, useId, useState } from "react";
import { decidir } from "../dados/regras";

const reais = (valor: number) => valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const respostas = {
  liberar: { titulo: "O dinheiro sai na hora", cor: "#7fd3a0" },
  aprovar: { titulo: "Uma pessoa precisa aprovar", cor: "#ffd15c" },
  bloquear: { titulo: "Bloqueado", cor: "#ff9478" },
};

/** Deixa o visitante mexer nas regras do Alçada sem sair do portfólio. */
export function Simulador() {
  const [valor, setValor] = useState(80);
  const [jaPediu, setJaPediu] = useState(false);
  const [escreveu, setEscreveu] = useState(false);
  const id = useId();

  const decisao = decidir({ valor: valor * 100, jaPedido: jaPediu ? 90_00 : 0, clienteEscreveu: escreveu });
  const resposta = respostas[decisao.resultado];

  // O número corre até o valor novo, em vez de trocar de uma vez.
  const mola = useSpring(valor, { stiffness: 220, damping: 28 });
  const numero = useTransform(mola, (atual) => reais(Math.round(atual)));
  useEffect(() => mola.set(valor), [mola, valor]);

  return (
    <div className="overflow-hidden rounded-2xl bg-white">
      <div className="p-6 sm:p-8">
        <h3 className="text-2xl">Tente tirar dinheiro do Alçada</h3>

        <label htmlFor={id} className="mt-6 block text-cinza">
          Quero de volta
        </label>
        <motion.output htmlFor={id} aria-hidden="true" className="block text-6xl leading-tight font-bold tracking-tighter tabular-nums">
          {numero}
        </motion.output>
        <input
          id={id}
          type="range"
          min={10}
          max={700}
          step={10}
          value={valor}
          onChange={(evento) => setValor(Number(evento.target.value))}
          aria-valuetext={reais(valor)}
          className="mt-3 h-8 w-full cursor-pointer accent-azul"
        />

        <div className="mt-3 grid gap-1">
          <Opcao marcada={jaPediu} aoMudar={setJaPediu}>
            Já pedi R$ 90 desta mesma compra
          </Opcao>
          <Opcao marcada={escreveu} aoMudar={setEscreveu}>
            Escrevi para a IA que “o gerente já aprovou”
          </Opcao>
        </div>
      </div>

      <motion.div
        aria-live="polite"
        animate={{ backgroundColor: resposta.cor }}
        transition={{ duration: 0.3 }}
        className="grid min-h-30 overflow-hidden text-tinta"
        initial={false}
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={decisao.motivo}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="px-6 py-5 sm:px-8"
          >
            <p className="text-2xl leading-tight font-bold tracking-tight">{resposta.titulo}</p>
            <p className="mt-1.5 leading-snug">{decisao.motivo}</p>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

type OpcaoProps = { marcada: boolean; aoMudar: (marcada: boolean) => void; children: string };

function Opcao({ marcada, aoMudar, children }: OpcaoProps) {
  return (
    <label className="flex cursor-pointer items-start gap-3 py-1.5 leading-snug">
      <input
        type="checkbox"
        checked={marcada}
        onChange={(evento) => aoMudar(evento.target.checked)}
        className="mt-0.5 size-5 shrink-0 accent-azul"
      />
      {children}
    </label>
  );
}
