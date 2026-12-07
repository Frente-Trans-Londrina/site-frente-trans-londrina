import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageFx } from "@/components/page-fx";
import { Words } from "@/components/words";

export const metadata: Metadata = {
  title: "Projetos",
  description: "Projetos e parcerias do Coletivo Tranvestigênere Frente Trans de Londrina.",
};

const INDEX = [
  { id: "jornada", label: "Jornada pela Visibilidade Trans" },
  { id: "vagalumes", label: "Projeto Vagalumes" },
  { id: "incidencia", label: "Incidência Política e Advocacy" },
  { id: "travessias", label: "Travessias Encruzilhadas" },
  { id: "trava", label: "Mostra de Arte TRAVA" },
];

// Cada projeto: título à esquerda (fixo ao rolar no desktop) e texto à direita.
function Proj({ id, n, title, children }: { id: string; n: string; title: string; children: ReactNode }) {
  return (
    <section className="sec" id={id}>
      <div className="in proj">
        <header className="proj-h">
          <span className="kick">{n}</span>
          <h2>{title}</h2>
        </header>
        <div className="prose">{children}</div>
      </div>
    </section>
  );
}

export default function Projetos() {
  return (
    <>
      <section className="phero stripes">
        <PageFx kind="aurora" />
        <div className="in hero-in">
          <span className="eyebrow">Projetos</span>
          <h1><Words text="Projetos e parcerias." /></h1>
          <p className="lead">Iniciativas próprias e em parceria, a partir das demandas da população trans de Londrina e região.</p>
        </div>
      </section>

      <section className="sec">
        <div className="in">
          <p className="sub">
            O Coletivo Tranvestigênere Frente Trans de Londrina desenvolve projetos próprios e em parceria com
            instituições públicas, organizações da sociedade civil, universidades, profissionais, empresas e agentes
            culturais. Suas iniciativas estão fundamentadas nas demandas da população trans, travesti, transmasculina e
            não binária de Londrina e região, compreendendo diferentes campos de atuação, como a educação, a saúde, a
            cultura e a participação política.
          </p>
          <nav className="chips" aria-label="Nesta página">
            {INDEX.map((i) => <a key={i.id} href={`#${i.id}`}>{i.label}</a>)}
          </nav>
        </div>
      </section>

      <Proj id="jornada" n="01" title="Jornada pela Visibilidade Trans">
        <p>
          A Jornada pela Visibilidade Trans é realizada anualmente pela Frente Trans de Londrina em parceria com a
          Universidade Estadual de Londrina (UEL), por meio do programa de extensão Práxis Itinerante, contando também
          com a colaboração do projeto de pesquisa Entretons e de outras organizações e instituições.
        </p>
        <p>
          A Jornada trabalha a visibilidade trans em duas dimensões complementares. A primeira, voltada à própria
          comunidade, compreende a importância do reconhecimento entre pares, do compartilhamento de experiências, da
          construção de vínculos e da constituição de um senso de pertencimento coletivo. A segunda diz respeito ao
          reconhecimento social das pessoas trans e travestis em sua humanidade, como sujeitos de direitos, produtoras
          de conhecimento, cultura e parte constitutiva da sociedade.
        </p>
        <p>
          Sua programação contempla mesas-redondas, rodas de conversa, oficinas, atividades artístico-culturais,
          exibições audiovisuais, manifestações públicas e espaços de organização política. Entre as discussões
          promovidas estão o acesso e a permanência na educação superior, o direito à saúde, o transfeminismo, a
          história do ativismo trans, as maternidades e paternidades trans, a produção artística e literária e as
          diferentes formas de manifestação da transfobia na sociedade brasileira.
        </p>
        <p>
          Em 2025, a Jornada foi realizada entre os dias 16 e 31 de janeiro, em referência ao Dia Nacional da
          Visibilidade Trans, celebrado em 29 de janeiro. Entre suas atividades estiveram a Marcha Trans por uma Vida
          Digna, realizada na região central de Londrina, a exibição do documentário Indianara e o lançamento da carta
          de reivindicação pela implementação de cotas para pessoas trans e travestis na UEL.
        </p>
        <p>
          A edição de 2026, realizada entre 23 de março e 8 de abril, em referência ao Dia Internacional da
          Visibilidade Trans, ampliou a ocupação de espaços culturais da cidade. A programação incluiu discussões sobre
          corpo, arte e política, oficinas de escrita criativa, atividades da cultura ballroom e a realização de uma
          Transassembleia dedicada à construção da política de ações afirmativas para pessoas trans e travestis na
          universidade.
        </p>
        <p>As atividades da Jornada são gratuitas e abertas à comunidade.</p>
        <p>
          <a className="textlink" href="https://projetos.uel.br/praxis/jornada-pela-visibilidade-trans-2025/" target="_blank" rel="noopener noreferrer">
            Ver as fotos da Jornada 2025 ↗
          </a>
        </p>
      </Proj>

      <Proj id="vagalumes" n="02" title="Projeto Vagalumes">
        <p>
          O Projeto Vagalumes é uma iniciativa da Frente Trans de Londrina em parceria com a Clínica Luminare, voltada
          à promoção da saúde mental da população trans e travesti. O projeto viabiliza o acesso ao atendimento
          psicológico em condições acessíveis, a partir de demandas identificadas pelo coletivo e por sua rede de
          organizações e instituições parceiras.
        </p>
        <p>
          Sua concepção parte do entendimento de que as condições de saúde mental das pessoas trans estão relacionadas
          também às circunstâncias sociais em que suas vidas se desenvolvem. A discriminação, a violência, a
          precarização das condições de vida e a fragilização de vínculos familiares e comunitários são questões que
          precisam ser consideradas na prática clínica, sem que a identidade de gênero seja, ela própria, compreendida
          como uma condição patológica.
        </p>
        <p>
          Nesse sentido, o Vagalumes contempla a formação e a supervisão dos profissionais envolvidos nos atendimentos,
          contribuindo para o desenvolvimento de práticas psicológicas tecnicamente qualificadas, éticas e
          comprometidas com o respeito à autonomia e à diversidade das experiências trans.
        </p>
        <p>
          O projeto possui também uma dimensão coletiva, prevendo a possibilidade de constituição de grupos
          terapêuticos, atividades de convivência e outros espaços de escuta e elaboração compartilhada de
          experiências. Reconhece-se, assim, a importância dos vínculos comunitários e das relações de pertencimento na
          promoção da saúde mental.
        </p>
        <p>
          Por meio do Vagalumes, a Frente Trans busca estabelecer uma interlocução permanente com profissionais,
          clínicas, instituições de ensino e demais setores da Psicologia em Londrina, contribuindo para a qualificação
          do atendimento à população trans na cidade.
        </p>
      </Proj>

      <Proj id="incidencia" n="03" title="Incidência Política e Advocacy">
        <p>
          A incidência política constitui uma frente permanente de atuação da organização. Seu trabalho consiste na
          articulação com diferentes setores da sociedade para a formulação, implementação e acompanhamento de
          políticas e iniciativas que assegurem à população trans o exercício de direitos fundamentais, especialmente
          nas áreas da saúde, educação, trabalho, renda, moradia, cultura e assistência social.
        </p>
        <p>
          Essa atuação envolve o diálogo com parlamentares, gestores públicos, secretarias municipais e estaduais,
          conselhos de direitos, instituições de ensino, empresas e organizações da sociedade civil. Entre os
          interlocutores da Frente Trans estão a Secretaria Municipal de Cultura, a Secretaria Municipal de Políticas
          para as Mulheres e a Secretaria Municipal de Assistência Social de Londrina, além de empresas como a Tata
          Consultancy Services (TCS), com as quais o coletivo busca construir possibilidades de cooperação.
        </p>
        <p>
          O trabalho de advocacy compreende a elaboração de propostas, documentos técnicos e reivindicações coletivas,
          o acompanhamento de processos decisórios, a participação em consultas e conferências públicas e a mobilização
          social em torno de pautas de interesse da população trans.
        </p>

        <h3>Cotas trans na Universidade Estadual de Londrina</h3>
        <p>
          Uma das principais iniciativas de incidência política da Frente Trans é a mobilização pela implementação de
          uma política de ações afirmativas para pessoas trans e travestis na Universidade Estadual de Londrina.
        </p>
        <p>
          A reivindicação vem sendo conduzida pelo coletivo desde novembro de 2024, quando foi apresentada na II
          Conferência Municipal dos Direitos das Pessoas <span className="lgbt">LGBTQIAPN+</span> de Londrina. Desde então, a Frente Trans tem
          articulado estudantes, docentes, servidores, movimentos sociais e setores da administração universitária em
          torno da proposta.
        </p>
        <p>
          O trabalho desenvolvido compreende a elaboração de uma carta pública de reivindicação, a mobilização da
          comunidade universitária, a participação no Grupo de Trabalho instituído pela Reitoria em 2025, o
          levantamento de experiências de ações afirmativas em outras universidades brasileiras, a produção de estudos
          técnicos e a elaboração de propostas normativas.
        </p>
        <p>
          Em interlocução com a Reitoria, o Comitê de Direitos Humanos e Ações Afirmativas (CDHAA) e o Serviço de
          Bem-Estar à Comunidade (SEBEC), a Frente Trans acompanha a tramitação da proposta nas instâncias
          deliberativas da universidade, defendendo uma política que contemple tanto o ingresso quanto as condições de
          permanência de pessoas trans e travestis na instituição.
        </p>

        <h3>Participação e controle social</h3>
        <p>A Frente Trans também integra espaços institucionais de participação popular e controle social das políticas públicas.</p>
        <p>
          No âmbito municipal, possui representação no Conselho Municipal dos Direitos das Mulheres de Londrina (CMDM),
          pelo segmento dos movimentos de mulheres lésbicas, bissexuais, transexuais e travestis. Na gestão iniciada em
          2026, sua representante integra também a Comissão Diretora do Conselho, ocupando o cargo de segunda
          secretária.
        </p>
        <p>
          No âmbito estadual, a organização foi eleita para compor, no biênio 2026–2028, o Comitê Intersetorial de
          Acompanhamento da Política de Promoção e Defesa dos Direitos de Lésbicas, Gays, Bissexuais, Travestis,
          Transexuais, Intersexuais e outras orientações sexuais, identidades e expressões de gênero do Estado do
          Paraná (Comitê <span className="lgbt">LGBTI+</span> PR).
        </p>
        <p>
          A participação nesses espaços permite que as demandas da população trans sejam incorporadas aos processos de
          formulação, acompanhamento e avaliação das políticas públicas, assegurando a presença de suas próprias
          organizações nas instâncias de discussão e deliberação.
        </p>
        <p>
          A Frente Trans mantém, ainda, relações de cooperação com outras organizações e iniciativas locais, como a ONG
          DOCE, responsável pela realização da Parada <span className="lgbt">LGBTI+</span> de Londrina, e o Front043, reconhecendo a importância da
          atuação articulada entre movimentos sociais, coletivos e agentes culturais.
        </p>
      </Proj>

      <Proj id="travessias" n="04" title="Projeto Travessias Encruzilhadas">
        <p>
          Travessias Encruzilhadas é um projeto editorial que reúne a produção literária e artística de dez pessoas
          trans, constituindo uma obra coletiva a ser publicada sob o selo da Frente Trans de Londrina.
        </p>
        <p>
          A publicação tem como matéria as experiências, os afetos, as inquietações e as lutas cotidianas de suas
          autorias. A proposta reconhece a pluralidade das experiências trans e a liberdade de cada participante para
          elaborar suas próprias narrativas, por meio da escrita e de diferentes linguagens artísticas.
        </p>
        <p>
          Ao investir na produção e na circulação dessas obras, o projeto busca enfrentar as desigualdades de acesso ao
          mercado editorial e aos espaços de difusão cultural, contribuindo também para o registro da memória e da
          produção intelectual e artística contemporânea da população trans.
        </p>
        <p>
          O projeto foi contemplado em 2026 pelo Edital de Apoio a Publicações Independentes – Outras Palavras
          (Chamamento Público nº 014/2026), da Secretaria de Estado da Cultura do Paraná, na categoria de Publicações
          Coletivas.
        </p>
        <p className="credit">
          PROJETO APROVADO PELA SECRETARIA DE ESTADO DA CULTURA – GOVERNO DO PARANÁ, COM RECURSOS DA POLÍTICA NACIONAL
          ALDIR BLANC DE FOMENTO À CULTURA, MINISTÉRIO DA CULTURA – GOVERNO FEDERAL.
        </p>
      </Proj>

      <Proj id="trava" n="05" title="Mostra de Arte TRAVA">
        <p>
          A Mostra de Arte TRAVA é uma iniciativa cultural da Frente Trans de Londrina dedicada à circulação e à
          valorização de produções artísticas de pessoas trans e travestis.
        </p>
        <p>
          Realizada pela primeira vez em 2022, com atividades na Concha Acústica de Londrina, a Mostra promoveu a
          exibição pública de produções audiovisuais dirigidas e protagonizadas por pessoas trans, em articulação com o
          projeto Tela Trans.
        </p>
        <p>
          A iniciativa reivindica a presença de artistas trans nos espaços culturais da cidade e o reconhecimento de
          sua produção artística, compreendendo o acesso à cultura tanto pela perspectiva da fruição quanto pelo
          direito à criação, à produção e à circulação de obras.
        </p>
      </Proj>
    </>
  );
}
