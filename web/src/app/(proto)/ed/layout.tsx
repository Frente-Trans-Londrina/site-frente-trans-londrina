import { EdFooter, EdHeader, EdVirar } from "@/components/ed/shell";
import "@/components/ed/ed.css";

export default function EdLayout({ children }: LayoutProps<"/ed">) {
  return (
    <div className="ed">
      <a href="#conteudo" className="ed-skip">Ir para o conteúdo</a>
      <EdHeader />
      {children}
      <EdVirar />
      <EdFooter />
    </div>
  );
}
