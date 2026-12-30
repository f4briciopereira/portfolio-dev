# Portfólio de Fabrício Pereira

Meu portfólio, feito para o desafio **Portfólio Dev** da Rocketseat, com layout próprio e apoio do Claude.

![Começo do site, com o nome, a foto e os projetos](imagens/portfolio.jpg)

## O que tem

- Fita com as telas dos projetos, que anda sozinha e acelera com a rolagem
- Cartões de projeto que passam um por cima do outro
- Simulador com as regras do Alçada, para o visitante tentar "tirar dinheiro"
- Uma página para cada projeto
- Versão para celular, tablet e computador
- Animações desligadas para quem prefere sem movimento

## Tecnologias

| Tecnologia | Para que serve aqui |
|---|---|
| React | monta a tela em partes que se repetem |
| TypeScript | avisa erros antes de o site abrir |
| Tailwind CSS | cores, tamanhos e posições |
| React Router | troca de página sem recarregar |
| Motion | animações |
| Vite | liga o site no computador e prepara a versão final |
| Vitest | testes automáticos |

## Como rodar

Precisa do [Node.js](https://nodejs.org) 22.12 ou mais novo.

```
npm install
npm run dev
```

Depois abra o endereço que aparecer no terminal.

Outros comandos: `npm test` roda os testes e `npm run build` cria a versão final na pasta `dist`.

## Onde mudar cada coisa

```
src/dados/perfil.ts      contatos, formação, estudos e serviços
src/dados/tecnologias.ts tecnologias e para que servem
src/dados/projetos.ts    textos e cores dos projetos
estilo.css               cores do site
imagens/                 foto e telas dos projetos
```
