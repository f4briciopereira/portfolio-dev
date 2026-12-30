import { motion, useScroll, useTransform } from "motion/react";
import { Fragment, useRef, type ReactNode } from "react";

const saida = [0.16, 1, 0.3, 1] as const;

/** Título em que cada palavra sobe quando aparece na tela. */
export function Palavras({ texto, atraso = 0 }: { texto: string; atraso?: number }) {
  return texto.split(" ").map((palavra, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      {/* As margens negativas dão espaço para acento e cedilha não serem cortados. */}
      <motion.span
        // Quem é observado é a moldura. A palavra começa escondida, então nunca "apareceria" sozinha.
        initial="escondida"
        whileInView="visivel"
        viewport={{ once: true }}
        className="-my-[0.18em] -mr-[0.07em] inline-block overflow-hidden py-[0.18em] pr-[0.07em] align-top"
      >
        <motion.span
          className="inline-block"
          variants={{ escondida: { y: "135%" }, visivel: { y: 0 } }}
          transition={{ duration: 0.95, delay: atraso + i * 0.07, ease: saida }}
        >
          {palavra}
        </motion.span>
      </motion.span>
    </Fragment>
  ));
}

/** Conteúdo que entra quando chega na tela. */
export function Surgir({ children, atraso = 0, className }: { children: ReactNode; atraso?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay: atraso, ease: saida }}
    >
      {children}
    </motion.div>
  );
}

/** Imagem que desliza devagar dentro da moldura enquanto a página rola. */
export function Imagem({ src, alt }: { src: string; alt: string }) {
  const moldura = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: moldura, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-2.5%", "2.5%"]);

  return (
    <div ref={moldura} className="overflow-hidden rounded-2xl">
      <motion.img src={src} alt={alt} style={{ y, scale: 1.06 }} className="w-full" />
    </div>
  );
}
