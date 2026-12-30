import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeAll, expect, test, vi } from "vitest";
import { App } from "./App";
import { formacoes } from "./dados/perfil";
import { projetos } from "./dados/projetos";
import { tecnologias } from "./dados/tecnologias";

// O jsdom não tem estas partes do navegador, então entram versões vazias.
class ObservadorVazio {
  observe() {}
  unobserve() {}
  disconnect() {}
}
beforeAll(() => {
  vi.stubGlobal("scrollTo", () => {});
  vi.stubGlobal("IntersectionObserver", ObservadorVazio);
  vi.stubGlobal("ResizeObserver", ObservadorVazio);
});
afterEach(cleanup);

const abrir = (endereco: string) =>
  render(
    <MemoryRouter initialEntries={[endereco]}>
      <App />
    </MemoryRouter>,
  );

test("todo projeto tem uma página", () => {
  for (const projeto of projetos) {
    abrir(`/projetos/${projeto.id}`);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(projeto.nome);
    cleanup();
  }
});

test("projeto que não existe mostra um aviso", () => {
  abrir("/projetos/nao-existe");
  expect(screen.getByText("Esta página não existe")).toBeTruthy();
});

test("a página inicial leva a todos os projetos", () => {
  abrir("/");
  for (const projeto of projetos) {
    expect(screen.getByRole("heading", { level: 3, name: projeto.nome })).toBeTruthy();
    expect(document.querySelector(`a[href="/projetos/${projeto.id}"]`)).toBeTruthy();
  }
});

test("o simulador muda a resposta com o valor", () => {
  abrir("/");
  expect(screen.getByText("O dinheiro sai na hora")).toBeTruthy();
  fireEvent.change(screen.getByRole("slider"), { target: { value: "600" } });
  expect(screen.getByText("Bloqueado")).toBeTruthy();
});

test("a página inicial mostra toda a formação", () => {
  abrir("/");
  for (const formacao of formacoes) {
    const item = screen.getByRole("heading", { level: 3, name: formacao.nome }).closest("li");
    expect(item?.textContent).toContain(formacao.onde);
    expect(item?.textContent).toContain(formacao.concluido ? "Concluído" : "Em andamento");
  }
});

test("escolher uma tecnologia mostra os projetos em que ela aparece", () => {
  abrir("/");
  const secao = within(document.querySelector<HTMLElement>("#tecnologias")!);
  fireEvent.click(secao.getByRole("button", { name: "PostgreSQL" }));
  expect(secao.getByRole("link", { name: "Alçada" })).toBeTruthy();
  expect(secao.queryByRole("link", { name: "GoNotePad" })).toBeNull();
});

test("toda tecnologia que não estudei aparece em algum projeto", () => {
  const usadas = projetos.flatMap((projeto) => projeto.tecnologias);
  for (const tecnologia of tecnologias.filter((t) => !t.estudei)) expect(usadas).toContain(tecnologia.nome);
});
