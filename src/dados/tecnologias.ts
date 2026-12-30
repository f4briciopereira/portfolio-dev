// Os projetos de cada tecnologia são encontrados sozinhos, pelo nome.
// Por isso o nome precisa ser igual ao que está em projetos.ts.
export type Tecnologia = { nome: string; estudei: boolean; uso: string };

// Quando estudar uma tecnologia, troque false por true.
export const grupos: { titulo: string; tecnologias: Tecnologia[] }[] = [
  {
    titulo: "Front-end",
    tecnologias: [
      { nome: "HTML e CSS", estudei: true, uso: "Montam a página e cuidam da aparência, das cores à versão de celular." },
      { nome: "Bootstrap", estudei: false, uso: "Traz partes prontas de página, como menu e janelas." },
      { nome: "TypeScript", estudei: false, uso: "É o JavaScript com avisos de erro antes de o site rodar. Serve também no back-end." },
      { nome: "React", estudei: false, uso: "Monta as telas em pedaços que podem ser usados de novo." },
      { nome: "Tailwind CSS", estudei: false, uso: "Traz classes prontas para escrever o CSS mais rápido." },
    ],
  },
  {
    titulo: "Back-end",
    tecnologias: [
      { nome: "Java", estudei: true, uso: "Linguagem do curso de 54 horas que terminei em maio de 2026." },
      { nome: "MySQL", estudei: true, uso: "Banco de dados que organiza as informações em tabelas." },
      { nome: "Node.js", estudei: false, uso: "Faz o JavaScript rodar no servidor." },
      { nome: "Fastify", estudei: false, uso: "Recebe os pedidos que chegam ao servidor e devolve as respostas." },
      { nome: "PostgreSQL", estudei: false, uso: "Banco de dados que guarda as compras e os reembolsos." },
      { nome: "Go", estudei: false, uso: "Linguagem que usei para criar uma API de lembretes." },
      { nome: "SQLite", estudei: false, uso: "Banco de dados que cabe em um único arquivo." },
    ],
  },
  {
    titulo: "Ferramentas e IA",
    tecnologias: [
      { nome: "Git e GitHub", estudei: true, uso: "Guardam o código e o histórico de cada mudança." },
      { nome: "Figma", estudei: true, uso: "Programa para desenhar as telas antes de começar o código." },
      { nome: "Inteligência Artificial", estudei: true, uso: "Terminei o curso da Conquer. Uso para programar e também dentro do Alçada." },
      { nome: "Gemini", estudei: false, uso: "A inteligência artificial que conversa com o cliente." },
      { nome: "Vitest", estudei: false, uso: "Confere sozinho se o site continua funcionando depois de uma mudança." },
    ],
  },
];

export const tecnologias = grupos.flatMap((grupo) => grupo.tecnologias);
