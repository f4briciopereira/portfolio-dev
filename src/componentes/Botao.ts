const base =
  "inline-block cursor-pointer rounded-xl px-6 py-3.5 font-semibold transition-[scale,background-color,color] duration-200 hover:scale-105 active:scale-95";

/** Os botões do site. O limão e o vidro são para o fundo azul. */
export const botao = {
  cheio: `${base} bg-tinta text-white`,
  claro: `${base} bg-white/70 text-tinta hover:bg-white`,
  limao: `${base} bg-limao text-tinta`,
  vidro: `${base} bg-white/15 text-white hover:bg-white hover:text-tinta`,
};
