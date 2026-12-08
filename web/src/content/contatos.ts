// Contatos da Frente Trans de Londrina. E-mail informado pela equipe (dez/2026).
// As "portas" dizem a quem chega qual canal usar e o que contar na primeira mensagem.

export const EMAIL = "coletivofrentetranslondrina@gmail.com";
export const INSTAGRAM = { nome: "@frentetranslondrina", url: "https://www.instagram.com/frentetranslondrina/" };
export const LONDRINA_CULTURA = "https://londrinacultura.londrina.pr.gov.br/agente/2699/";

export type Canal = "email" | "instagram" | "perfil";
export type Porta = {
  id: string;
  nome: string;
  chamada: string;
  mande: string; // o que contar na primeira mensagem
  canais: Canal[];
  veja?: { rotulo: string; href: string };
};

export const PORTAS: Porta[] = [
  {
    id: "imprensa",
    nome: "Imprensa",
    chamada: "Entrevistas, pautas e dados sobre a população trans de Londrina e região.",
    mande: "Diga o veículo, a pauta e o prazo.",
    canais: ["email", "instagram"],
    veja: { rotulo: "O que já saiu sobre a Frente", href: "/links" },
  },
  {
    id: "parcerias",
    nome: "Parcerias institucionais",
    chamada: "Universidades, poder público, coletivos, empresas e organizações que querem construir junto.",
    mande: "Conte quem é a instituição, qual é a ideia e o que espera da Frente.",
    canais: ["email", "perfil"],
    veja: { rotulo: "Projetos e parcerias", href: "/projetos" },
  },
  {
    id: "participar",
    nome: "Quero participar",
    chamada: "Para conhecer o coletivo, acompanhar as atividades e se aproximar.",
    mande: "Diga quem é você e o que quer conhecer. A conversa começa por aí.",
    canais: ["instagram", "email"],
    veja: { rotulo: "Nossa história", href: "/historia" },
  },
  {
    id: "apoiar",
    nome: "Quero apoiar",
    chamada: "Campanhas, divulgação e ajuda às ações da Frente.",
    mande: "As campanhas são divulgadas no Instagram. Escreva para combinar como ajudar.",
    canais: ["instagram", "email"],
    veja: { rotulo: "Projetos em andamento", href: "/projetos" },
  },
];
