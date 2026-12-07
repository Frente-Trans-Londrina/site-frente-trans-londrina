// Equipe da Frente Trans Londrina, como a Úrsula definiu no documento "Equipe" (Google Docs, 07/12/2026),
// com fotos enviadas por cada pessoa para o site (pasta "Equipe" no Drive da Frente).
// As fotos NÃO ficam no Git (repositório público): moram no Vercel Blob "frente-trans-fotos" (conta da Frente).
// Para trocar uma foto: `vercel blob put` em equipe/<nome>.jpg e colar aqui o endereço que ele devolver.
const BLOB = "https://avceunqyawfpkgqz.public.blob.vercel-storage.com/equipe/";
export const FOTO_GRUPO = `${BLOB}grupo-pHokoujH8exL36hvAcu75sIXcKR5JP.jpg`;
// Não inventar função nem rede: quem não tem no documento fica sem.
export type Pessoa = {
  slug: string;
  foto: string;
  nome: string;
  funcao?: string;
  instagram?: string; // só o usuário, sem @
  // frente de trabalho de quem não tem função no documento; aConfirmar = deduzido das reuniões, falta a Úrsula validar
  frente?: string;
  aConfirmar?: boolean;
};

export const COORDENACAO: Pessoa[] = [
  { slug: "ursula", foto: `${BLOB}ursula-snzHUpDddRHD6TIMSuP8fkEvZBfHo7.jpg`, nome: "Ursula Boreal Lopes Brevilheri", funcao: "Secretária-Geral", instagram: "ursula.boreal" },
  { slug: "oliver", foto: `${BLOB}oliver-QpnQfWudX0bLPxTr65oGYqeum42cSa.jpg`, nome: "Oliver Leticia Fernandes", funcao: "Fundador", instagram: "oliverleticiafernandes" },
  { slug: "juuara", foto: `${BLOB}juuara-XYWQ5IHo9WqOwmxmxgnJDBw9ROIAAy.jpg`, nome: "Juuara Armond", funcao: "Fundadora", instagram: "juupreetaa" },
  { slug: "dhi", foto: `${BLOB}dhi-1GeQVD0dKeWCUtU0y0bacR5YX6FCCw.jpg`, nome: "Dhi Ferreira", funcao: "Coordenação de Arte e Cultura", instagram: "dhidhi.e" },
  { slug: "zero", foto: `${BLOB}zero-eQPOg5X6HI1JI5rwDrL6hbUUWAgEvk.jpg`, nome: "Zero D. Carmona", funcao: "Coordenação da Feira arT", instagram: "zerocarmona" },
  { slug: "regina", foto: `${BLOB}regina-vJacRz6jDHSPAMhW64WFfaEN11rzZc.jpg`, nome: "Regina Luiza Lima de Sousa", funcao: "Coordenação de Incidência Política", instagram: "travajuche" },
];

export const VOLUNTARIES: Pessoa[] = [
  { slug: "gael", foto: `${BLOB}gael-1ghcMaZZCAD9k4ap685ncFerM5xrYo.jpg`, nome: "Gael Oliveira", instagram: "gael.oliveira73", frente: "Desenvolvimento e design do site", aConfirmar: true },
  { slug: "mandy", foto: `${BLOB}mandy-lywfX4cXcEcGSRerx19XogXOS3DX2z.jpg`, nome: "Mandy Landucci", frente: "Organização do projeto do site", aConfirmar: true },
  { slug: "gui", foto: `${BLOB}gui-K3zRn8BHM9HiK42kfWiEIMVB9l38XE.jpg`, nome: "Gui Marques", instagram: "jgmarx_", aConfirmar: true },
];
