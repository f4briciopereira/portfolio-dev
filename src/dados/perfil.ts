export const contatos = {
  email: "fabricio.dev.ads@gmail.com",
  linkedin: "https://www.linkedin.com/in/fabricio-pereira-dev",
  github: "https://github.com/f4briciopereira",
  // Para mostrar o Instagram, escreva o endereço entre as aspas:
  instagram: "",
};

// Quando terminar um curso, troque false por true.
export const formacoes = [
  { nome: "Graduação em Análise e Desenvolvimento de Sistemas", onde: "Univiçosa", concluido: false },
  { nome: "Full Stack", onde: "Rocketseat", concluido: false },
  { nome: "Inteligência Artificial", onde: "Conquer Business School", concluido: true },
];

// Quando terminar uma matéria, troque "agora" por "feito" e marque a próxima como "agora".
export const estudos: { nome: string; detalhe: string; fase: "feito" | "agora" | "depois" }[] = [
  { nome: "Git e GitHub", detalhe: "Concluído em janeiro de 2026", fase: "feito" },
  { nome: "Java", detalhe: "54 horas na Udemy, maio de 2026", fase: "feito" },
  { nome: "HTML e CSS", detalhe: "Fundamentos concluídos", fase: "feito" },
  { nome: "Inteligência Artificial", detalhe: "Concluído na Conquer", fase: "feito" },
  { nome: "CSS avançado", detalhe: "Estou estudando agora", fase: "agora" },
  { nome: "JavaScript", detalhe: "É o próximo", fase: "depois" },
  { nome: "Node.js", detalhe: "Depois", fase: "depois" },
  { nome: "React", detalhe: "Depois", fase: "depois" },
];

export const servicos = [
  {
    nome: "Criação de sites",
    texto: "Site para o seu negócio ou para mostrar seu trabalho, pronto para o celular e já no ar.",
  },
  {
    nome: "Sistemas e apps",
    texto: "Cadastro, pedidos e agenda organizados em uma tela, sem depender de papel e planilha.",
  },
  {
    nome: "Automações",
    texto: "Tarefas repetidas que passam a rodar sozinhas, com inteligência artificial quando ela ajudar.",
  },
  {
    nome: "Melhorias em site pronto",
    texto: "Troca de textos e imagens, correção de layout e acerto do que não funciona bem no celular.",
  },
];
