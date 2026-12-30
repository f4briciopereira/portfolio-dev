import { MotionConfig } from "motion/react";
import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router";
import { Rodape } from "./componentes/Rodape";
import { Topo } from "./componentes/Topo";
import { Transicao } from "./componentes/Transicao";
import { Inicio } from "./paginas/Inicio";
import { NaoEncontrada } from "./paginas/NaoEncontrada";
import { PaginaDoProjeto } from "./paginas/PaginaDoProjeto";

export function App() {
  const { pathname, hash, key } = useLocation();

  // Ao trocar de página, volta ao topo. Se o endereço tem #projetos, vai até essa parte.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, key]);

  return (
    // "user": quem desligou animações no aparelho não vê movimento aqui.
    <MotionConfig reducedMotion="user">
      <Transicao />
      <Topo />
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/projetos/:id" element={<PaginaDoProjeto />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Rodape />
    </MotionConfig>
  );
}
