/** As tecnologias de um projeto. */
export function Etiquetas({ tecnologias }: { tecnologias: string[] }) {
  return (
    <ul aria-label="Tecnologias" className="flex flex-wrap gap-2">
      {tecnologias.map((tecnologia) => (
        <li key={tecnologia} className="rounded-lg bg-white/70 px-3 py-1.5 text-base leading-tight">
          {tecnologia}
        </li>
      ))}
    </ul>
  );
}
