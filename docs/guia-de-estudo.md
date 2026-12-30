# Guia de estudo do portfólio

Este site usa React e TypeScript, que você ainda vai ver na formação. Não tente entender tudo agora. Siga esta ordem.

## Agora: o que você já estudou

- **Cores:** em `estilo.css`, dentro de `@theme`. Troque `--color-azul` e veja o botão, as matérias concluídas e o contato mudarem juntos.
- **Cartões que grudam:** ainda em `estilo.css`, na classe `.empilha`. O `position: sticky` prende cada cartão no topo enquanto o próximo passa por cima.
- **Celular e computador:** o bloco `@media (width >= 64rem)` só vale em telas grandes.
- **Textos:** em `src/dados/perfil.ts` e `src/dados/projetos.ts`. Mude só o que está entre aspas.

## Quando chegar em JavaScript

Leia `src/dados/regras.ts`. É uma função com três `if`. A ordem importa: tente trocar os dois primeiros de lugar e rode `npm test`.

## Quando chegar em TypeScript

Em `src/dados/projetos.ts`, veja o `type Projeto`. Apague o `nome` de um projeto e olhe o aviso que o VS Code mostra.

## Quando chegar em React

1. `src/componentes/Rodape.tsx`: o componente mais simples.
2. `src/componentes/Etiquetas.tsx`: recebe uma lista e repete um pedaço da tela com `map`.
3. `src/componentes/Simulador.tsx`: guarda o que o visitante escolheu com `useState`.
4. `src/componentes/Animados.tsx`: animações usadas no site inteiro.
5. `src/componentes/Fita.tsx`: o mais difícil. Move os projetos e mede a velocidade da rolagem.

## O que é o Tailwind

No lugar de criar uma classe e escrever o CSS dela em outro arquivo, você usa classes prontas:

| Classe | CSS que ela faz |
|---|---|
| `mt-4` | `margin-top: 1rem` |
| `font-bold` | `font-weight: 700` |
| `bg-azul` | `background-color: #2541f0` |
| `lg:grid-cols-3` | três colunas, só em telas grandes |

## Perguntas que podem fazer

**Por que os projetos ficam em um arquivo de dados?**
Para adicionar um projeto sem escrever outra página. O React monta a página a partir dos dados.

**Como a fita de projetos não acaba?**
A lista aparece duas vezes. Quando anda metade, volta ao começo, e como as duas metades são iguais, ninguém percebe.

**E quem não gosta de animação?**
Se a pessoa desligou as animações no aparelho, a fita fica parada e o resto do site funciona igual.

**O que os testes conferem?**
Os limites do simulador, se cada projeto tem página e se a página inicial leva a todos eles.

**Precisava de React para este site?**
Não. HTML e CSS dariam conta da maior parte. O React ajuda no simulador e nas páginas de projeto.
