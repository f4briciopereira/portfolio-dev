import alcada from "../../imagens/alcada.jpg";
import efg from "../../imagens/efg.jpg";
import gonotepad from "../../imagens/gonotepad.jpg";
import portfolio from "../../imagens/portfolio.jpg";

export type Projeto = {
  id: string;
  nome: string;
  resumo: string;
  imagem: string;
  descricaoDaImagem: string;
  tecnologias: string[];
  site?: string;
  codigo?: string;
  aviso?: string;
  credito: string;
  cor: string;
  sobre: string;
  comoFunciona: string[];
  decisoes: { titulo: string; texto: string }[];
};

export const projetos: Projeto[] = [
  {
    id: "alcada",
    cor: "#dff78f",
    nome: "Alçada",
    resumo:
      "Um atendente com IA que recebe pedidos de reembolso. A IA conversa, mas quem decide se o dinheiro sai é o servidor.",
    imagem: alcada,
    descricaoDaImagem:
      "Tela do Alçada, com o robô Tino conversando com um cliente e um pedido de R$ 349 esperando aprovação",
    tecnologias: ["TypeScript", "Node.js", "Fastify", "PostgreSQL", "Gemini", "HTML e CSS"],
    site: "https://alcada.onrender.com",
    codigo: "https://github.com/f4briciopereira/alcada",
    aviso: "O site pode levar cerca de um minuto para abrir.",
    credito: "Desenvolvido com apoio do Claude.",
    sobre:
      "Uma IA que atende clientes pode ser enganada em uma conversa. Se ela também puder liberar dinheiro, o golpe funciona. No Alçada, a IA só consegue fazer o pedido. As regras de valor ficam no servidor, onde conversa não muda nada.",
    comoFunciona: [
      "O cliente escreve o que aconteceu e o Gemini entende o pedido.",
      "A IA pede o reembolso ao servidor. É a única coisa que ela consegue fazer.",
      "O servidor soma tudo que já foi pedido naquela compra e aplica as regras.",
      "Até R$ 100 pode sair na hora, até R$ 500 uma pessoa aprova e acima disso é bloqueado.",
    ],
    decisoes: [
      {
        titulo: "Somar por compra, e não por pedido",
        texto: "Sem isso, bastaria dividir R$ 400 em quatro pedidos de R$ 100 para fugir da aprovação.",
      },
      {
        titulo: "Dinheiro em centavos",
        texto: "O computador erra contas com vírgula, como 0,1 + 0,2. Guardar 8990 no lugar de 89,90 evita isso.",
      },
      {
        titulo: "Atendimento simulado de reserva",
        texto: "Se o Gemini demora ou cai, um atendimento sem IA assume, e o cliente não fica sem resposta.",
      },
    ],
  },
  {
    id: "efg",
    cor: "#d5dcff",
    nome: "EFG Estética Automotiva",
    resumo: "Site de uma estética automotiva, com serviços, resultados, equipe e contato.",
    imagem: efg,
    descricaoDaImagem: "Página inicial da EFG Estética Automotiva, com o desenho de um carro em vermelho",
    tecnologias: ["HTML e CSS", "Bootstrap"],
    codigo: "https://github.com/f4briciopereira/efg-estetica-automotiva",
    credito: "Feito com dois colegas de ADS, em cima de um modelo do Bootstrap.",
    sobre:
      "Um site de uma página para apresentar uma estética automotiva: o que ela faz, como fica o resultado e como falar com a equipe.",
    comoFunciona: [
      "A página apresenta três serviços: limpeza simples, limpeza completa e polimento.",
      "Cada resultado abre uma janela com a foto e o que está incluído.",
      "O menu leva direto a cada parte e se adapta ao celular.",
    ],
    decisoes: [
      {
        titulo: "Começar de um modelo pronto",
        texto: "O modelo Agency, do Bootstrap, já resolve a base. O trabalho foi adaptar textos, imagens e identidade.",
      },
    ],
  },
  {
    id: "gonotepad",
    cor: "#e4e6e1",
    nome: "GoNotePad",
    resumo: "API de lembretes em Go, em que o código que atende o pedido não sabe qual banco é usado.",
    imagem: gonotepad,
    descricaoDaImagem: "Exemplo de um pedido para criar um lembrete e a resposta da API",
    tecnologias: ["Go", "SQLite"],
    // Depois de publicar no GitHub, tire as duas barras da linha abaixo:
    // codigo: "https://github.com/f4briciopereira/gonotepad",
    credito: "Desafio da Rocketseat, desenvolvido com apoio do Claude.",
    sobre:
      "Uma API para criar, ver, alterar e apagar lembretes. O foco do desafio é separar as partes do sistema, para trocar uma sem mexer nas outras.",
    comoFunciona: [
      "O controller recebe o pedido, confere os dados e devolve a resposta.",
      "O repositório é o único lugar que fala com o banco.",
      "Entre os dois há uma interface, que diz o que dá para pedir sem contar como é feito.",
    ],
    decisoes: [
      {
        titulo: "Testar sem banco",
        texto: "Os testes do controller usam um repositório em memória. Isso mostra que ele não depende do SQLite.",
      },
      {
        titulo: "Erro de banco não vai para o cliente",
        texto: "O detalhe fica no terminal. Quem chama a API recebe uma mensagem simples.",
      },
    ],
  },
  {
    id: "portfolio",
    cor: "#cdf545",
    nome: "Este portfólio",
    resumo: "O site que você está vendo, com um arquivo de dados que monta todas as páginas.",
    imagem: portfolio,
    descricaoDaImagem: "Começo deste portfólio, com o nome, a foto e os projetos passando embaixo",
    tecnologias: ["React", "TypeScript", "Tailwind CSS", "Motion", "React Router", "Vitest", "HTML e CSS"],
    codigo: "https://github.com/f4briciopereira/portfolio-dev",
    credito: "Desafio Portfólio Dev da Rocketseat, com layout próprio e apoio do Claude.",
    sobre:
      "O desafio pedia uma página com apresentação, habilidades, projetos, serviços e contato. Eu quis um site simples de ler, em que os projetos aparecem logo no começo.",
    comoFunciona: [
      "Os projetos ficam em um arquivo de dados. As páginas são montadas a partir dele.",
      "A fita de projetos anda sozinha e acelera quando a página rola.",
      "O simulador do Alçada usa os mesmos limites do projeto original.",
    ],
    decisoes: [
      {
        titulo: "Voltar para o simples",
        texto: "Versões anteriores tinham uma cidade em 3D e um mapa animado. Chamavam mais atenção que os projetos, então saíram.",
      },
      {
        titulo: "Funciona sem mouse e sem animação",
        texto: "Dá para usar tudo pelo teclado, e quem desligou animações no aparelho vê o site parado.",
      },
    ],
  },
];

export const buscarProjeto = (id: string | undefined) => projetos.find((projeto) => projeto.id === id);
