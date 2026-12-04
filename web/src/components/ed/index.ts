import type { ComponentType } from "react";
import { Contatos, Equipe, Historia, Links, Projetos, QuemSomos } from "./paginas";

export const PAGINAS: Record<string, ComponentType> = {
  "quem-somos": QuemSomos,
  historia: Historia,
  equipe: Equipe,
  projetos: Projetos,
  links: Links,
  contatos: Contatos,
};
