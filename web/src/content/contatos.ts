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
  assunto: string; // assunto e roteiro que o botão "Escrever por e-mail" já deixa preenchidos
  roteiro: string[];
};

// e-mail com assunto e roteiro prontos (quebras de linha em CRLF, como o mailto pede)
export function mailto(p?: Pick<Porta, "assunto" | "roteiro">) {
  if (!p) return `mailto:${EMAIL}`;
  const corpo = ["Olá, Frente Trans!", "", ...p.roteiro].join("\r\n");
  return `mailto:${EMAIL}?subject=${encodeURIComponent(p.assunto)}&body=${encodeURIComponent(corpo)}`;
}

export const PORTAS: Porta[] = [
  {
    id: "imprensa",
    nome: "Imprensa",
    chamada: "Entrevistas, pautas e dados sobre a população trans de Londrina e região.",
    mande: "Diga o veículo, a pauta e o prazo.",
    canais: ["email", "instagram"],
    veja: { rotulo: "O que já saiu sobre a Frente", href: "/noticias" },
    assunto: "Imprensa: pedido de entrevista",
    roteiro: ["Sou [nome], do veículo [veículo].", "Pauta:", "Prazo:", "Contato para retorno:"],
  },
  {
    id: "parcerias",
    nome: "Parcerias institucionais",
    chamada: "Universidades, poder público, coletivos, empresas e organizações que querem construir junto.",
    mande: "Conte quem é a instituição, qual é a ideia e o que espera da Frente.",
    canais: ["email", "perfil"],
    veja: { rotulo: "Projetos e parcerias", href: "/projetos" },
    assunto: "Parceria institucional",
    roteiro: ["Escrevo pela [instituição].", "A ideia:", "O que esperamos da Frente:", "Contato para retorno:"],
  },
  {
    id: "participar",
    nome: "Quero participar",
    chamada: "Para conhecer o coletivo, acompanhar as atividades e se aproximar.",
    mande: "Diga quem é você e o que quer conhecer. A conversa começa por aí.",
    canais: ["instagram", "email"],
    veja: { rotulo: "Nossa história", href: "/historia" },
    assunto: "Quero participar da Frente",
    roteiro: ["Meu nome é [nome] e moro em [cidade].", "O que quero conhecer:"],
  },
  {
    id: "apoiar",
    nome: "Quero apoiar",
    chamada: "Campanhas, divulgação e ajuda às ações da Frente.",
    mande: "As campanhas são divulgadas no Instagram. Escreva para combinar como ajudar.",
    canais: ["instagram", "email"],
    veja: { rotulo: "Projetos em andamento", href: "/projetos" },
    assunto: "Quero apoiar a Frente",
    roteiro: ["Sou [nome] e quero apoiar.", "O jeito de ajudar que imagino:"],
  },
];
