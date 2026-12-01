export const evento = {
  nome: "Festival Sabores da Alta Paulista",
  slogan: "Três dias para provar o melhor da cozinha da região.",
  data: "4 a 6 de junho de 2027 · das 11h às 22h",
  dataCurta: "4 a 6 de junho de 2027",
  horario: "11h às 22h",
  local: "Recinto de Exposições — Osvaldo Cruz/SP",
  avisoDidatico: "Evento fictício criado para fins didáticos",
  coresSugeridas: {
    vermelhoTomate: "#dc2626",
    verdeFolha: "#16a34a",
    creme: "#fefce8",
  },
  navegacao: [
    { href: "#sobre", rotulo: "Sobre" },
    { href: "#programacao", rotulo: "Programação" },
    { href: "#atracoes", rotulo: "Atrações" },
    { href: "#numeros", rotulo: "Números" },
    { href: "#duvidas", rotulo: "Dúvidas" },
  ],
  sobre:
    "Vinte barracas de restaurantes, produtores rurais e cozinheiros da região, com aulas-show e uma competição de pratos feitos com ingredientes locais. A entrada é gratuita; os ingressos são só para as aulas-show com degustação.",
  pilares: [
    {
      titulo: "Barracas regionais",
      descricao:
        "Restaurantes, produtores rurais e cozinheiros da Alta Paulista reunidos em um só espaço.",
      icone: "utensils",
    },
    {
      titulo: "Aulas-show com degustação",
      descricao:
        "Nove sessões práticas com receitas tradicionais, técnicas de preparo e prova dos pratos.",
      icone: "flame",
    },
    {
      titulo: "Competição de pratos locais",
      descricao:
        "Receitas autorais avaliadas pelo uso criativo de ingredientes produzidos na região.",
      icone: "award",
    },
  ],
  numeros: [
    {
      valor: "20",
      valorNumero: 20,
      rotulo: "barracas",
      detalhe: "Restaurantes, cozinheiros e produtores",
    },
    {
      valor: "9",
      valorNumero: 9,
      rotulo: "aulas-show",
      detalhe: "Com degustação durante o festival",
    },
    {
      valor: "3",
      valorNumero: 3,
      rotulo: "dias",
      detalhe: "De sexta a domingo, das 11h às 22h",
    },
  ],
  diasProgramacao: [
    { id: "Todos", rotulo: "Todos os dias" },
    { id: "Sex", rotulo: "Sexta (04/06)" },
    { id: "Sáb", rotulo: "Sábado (05/06)" },
    { id: "Dom", rotulo: "Domingo (06/06)" },
  ],
  programacao: [
    {
      dia: "Sex",
      horario: "18h",
      atividade: "Abertura com música ao vivo",
      categoria: "Música",
      detalhe: "Recepção do público e início do funcionamento noturno das 20 barracas.",
    },
    {
      dia: "Sáb",
      horario: "11h",
      atividade: "Aula-show: pamonha e curau de milho verde",
      categoria: "Aula-show",
      detalhe: "Preparo tradicional do milho verde com degustação ao final da apresentação.",
    },
    {
      dia: "Sáb",
      horario: "15h",
      atividade: "Aula-show: doces de leite e de abóbora",
      categoria: "Aula-show",
      detalhe: "Ponto de tacho, textura e segredos das receitas de fazenda da região.",
    },
    {
      dia: "Sáb",
      horario: "19h",
      atividade: "Competição de pratos com ingredientes locais",
      categoria: "Competição",
      detalhe: "Cozinheiros apresentam criações inéditas valorizando produtores da Alta Paulista.",
    },
    {
      dia: "Dom",
      horario: "12h",
      atividade: "Almoço caipira coletivo",
      categoria: "Gastronomia",
      detalhe: "Pratos típicos servidos nas barracas para reunir famílias e visitantes.",
    },
    {
      dia: "Dom",
      horario: "17h",
      atividade: "Premiação e encerramento",
      categoria: "Encerramento",
      detalhe: "Anúncio dos vencedores da competição e programação final do festival.",
    },
  ],
  atracoes: [
    {
      nome: "Dona Cida",
      especialidade: "Cozinha caipira",
      descricao: "Cozinheira há 40 anos, famosa pelo frango com quiabo.",
      destaque: "Frango com quiabo",
      iniciais: "DC",
    },
    {
      nome: "Chef Marcos Lima",
      especialidade: "Churrasco",
      descricao: "Especialista em cortes e assados no fogo de chão.",
      destaque: "Assados no fogo de chão",
      iniciais: "ML",
    },
    {
      nome: "Júlia Tanaka",
      especialidade: "Confeitaria",
      descricao: "Doces que misturam receitas japonesas e caipiras.",
      destaque: "Confeitaria nipo-caipira",
      iniciais: "JT",
    },
    {
      nome: "Sítio Boa Vista",
      especialidade: "Produtor rural",
      descricao: "Queijos e doces artesanais feitos pela família.",
      destaque: "Queijos e doces artesanais",
      iniciais: "SB",
    },
  ],
  ingressos: [
    {
      nome: "Entrada",
      preco: "Gratuita",
      valorNumero: 0,
      descricao: "Acesso livre ao recinto, às 20 barracas e às atrações musicais.",
    },
    {
      nome: "Aula-show com degustação",
      preco: "R$ 25",
      valorNumero: 25,
      descricao: "Vaga em 1 aula-show à escolha com porção de degustação incluída.",
    },
    {
      nome: "Passaporte de aulas-show",
      preco: "R$ 90",
      valorNumero: 90,
      descricao: "Acesso às aulas-show com degustação nos três dias de evento.",
    },
  ],
  perguntasFrequentes: [
    {
      pergunta: "Aceita cartão?",
      resposta: "Sim, todas as barracas aceitam cartão e Pix.",
    },
    {
      pergunta: "Tem opção vegetariana?",
      resposta: "Sim, pelo menos cinco barracas têm pratos sem carne.",
    },
    {
      pergunta: "Posso levar meu cachorro?",
      resposta: "Pode, desde que na coleira.",
    },
    {
      pergunta: "A entrada no festival é paga?",
      resposta:
        "Não. A entrada no recinto e o acesso às barracas são gratuitos; os ingressos são apenas para as aulas-show com degustação.",
    },
    {
      pergunta: "Qual é o horário e o local do evento?",
      resposta:
        "O festival acontece de 4 a 6 de junho de 2027, das 11h às 22h, no Recinto de Exposições em Osvaldo Cruz/SP.",
    },
  ],
};
