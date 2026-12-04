import type { ComponentType } from "react";
import { Cartaz } from "./cartaz";
import { Dossie } from "./dossie";
import { Zine } from "./zine";

export const CONCEITOS = [
  { slug: "cartaz", nome: "Cartaz", ideia: "A rua: uma parede de cartazes de ações reais, de tamanhos diferentes, com letras em stop-motion." },
  { slug: "dossie", nome: "Dossiê", ideia: "A prova: o site abre como documento, com cada afirmação ao lado do papel oficial que a comprova." },
  { slug: "zine", nome: "Zine", ideia: "A voz: capa de zine com o logo no centro e manchetes reais da imprensa recortadas em volta." },
] as const;

export const TELAS: Record<string, ComponentType> = { cartaz: Cartaz, dossie: Dossie, zine: Zine };
