import { motion } from "motion/react";
import { formacoes } from "../dados/perfil";
import { Surgir } from "./Animados";

/** Um curso por linha. O traço se desenha e o texto sobe quando a linha aparece. */
export function Formacao() {
  return (
    <ul className="mt-10 lg:mt-14">
      {formacoes.map((formacao) => (
        <li key={formacao.nome}>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="h-0.5 origin-left bg-tinta"
          />
          <Surgir className="flex flex-col items-start gap-5 py-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:py-10">
            <div>
              <h3 className="text-[clamp(1.75rem,4vw,3.6rem)]">{formacao.nome}</h3>
              <p className="mt-2.5 text-xl leading-tight text-cinza">{formacao.onde}</p>
            </div>
            <span
              className={`shrink-0 rounded-xl px-4 py-2.5 font-semibold ${formacao.concluido ? "bg-azul text-white" : "bg-limao text-tinta"}`}
            >
              {formacao.concluido ? "Concluído" : "Em andamento"}
            </span>
          </Surgir>
        </li>
      ))}
    </ul>
  );
}
