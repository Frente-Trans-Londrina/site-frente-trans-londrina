import type { Metadata } from "next";
import { Equipe } from "@/components/equipe/equipe";
import "@/components/equipe/equipe.css";

export const metadata: Metadata = {
  title: "Equipe",
  description: "A coordenação e as pessoas voluntárias do Coletivo Travestigênere Frente Trans de Londrina.",
};

export default function EquipePage() {
  return <Equipe />;
}
