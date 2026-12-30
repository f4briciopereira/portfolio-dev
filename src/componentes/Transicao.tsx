import { motion } from "motion/react";
import { useLocation } from "react-router";

/** Uma cortina que sobe a cada troca de página. */
export function Transicao() {
  const { pathname } = useLocation();
  return (
    <motion.div
      key={pathname}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 bg-azul"
      initial={{ y: "0%" }}
      animate={{ y: "-101%" }}
      transition={{ duration: 0.75, delay: 0.05, ease: [0.76, 0, 0.24, 1] }}
    />
  );
}
