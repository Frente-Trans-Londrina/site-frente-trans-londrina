// Projetos da Frente Trans. Texto integral do Google Doc "Projetos" da conta da Frente (revisto em 07/12/2026),
// sem mudar uma vírgula; *palavra* marca itálico. Resumo, ficha e destaque são recortes desse mesmo texto, e as
// fontes vêm de content/historia.ts e content/home.ts. A Feira arT está no documento só com o título: entra quando
// a Frente escrever o texto.
import { ASSENTOS } from "./home";
import { MARCOS } from "./historia";

export type Fonte = { label: string; url: string };
export type Bloco = { titulo?: string; paragrafos: string[] };

export type Projeto = {
  id: string; // âncora usada pelo Início e pelo Quem somos (/projetos#id)
  nome: string;
  curto: string; // nome para abas e listas
  area: string;
  resumo: string;
  ficha: { rotulo: string; valor: string }[];
  destaque: [string, string]; // linha de cima e de baixo do carimbo
  fontes: Fonte[];
  texto: Bloco[];
  credito?: string;
};

const fonteDe = (titulo: string) => MARCOS.find((m) => m.titulo === titulo)?.fonte;
const so = <T,>(xs: (T | undefined)[]) => xs.filter((x): x is T => Boolean(x));

export const INTRO =
  "O Coletivo Travestigênere Frente Trans de Londrina desenvolve projetos próprios e em parceria com instituições públicas, organizações da sociedade civil, universidades, profissionais, empresas e agentes culturais. Suas iniciativas estão fundamentadas nas demandas da população trans, travesti, transmasculina e não binária de Londrina e região, compreendendo diferentes campos de atuação, como a educação, a saúde, a cultura e a participação política."; // o Doc diz "Tranvestigênere"; o site usa Travestigênere (decisão do usuário, 07/12)

export const PROJETOS: Projeto[] = [
  {
    id: "jornada",
    nome: "Jornada pela Visibilidade Trans",
    curto: "Jornada",
    area: "Educação e cultura",
    resumo: "Todo ano, com a UEL: mesas, oficinas, arte, marcha e organização política. Gratuita e aberta à comunidade.",
    ficha: [
      { rotulo: "Quando", valor: "Anual · 2025: 16 a 31 de janeiro · 2026: 23 de março a 8 de abril" },
      { rotulo: "Com", valor: "UEL (Práxis Itinerante) e projeto de pesquisa Entretons" },
      { rotulo: "Entrada", valor: "Gratuita e aberta à comunidade" },
    ],
    destaque: ["Jornada", "anual"],
    fontes: so([fonteDe("Jornada pela Visibilidade Trans 2025"), fonteDe("Jornada pela Visibilidade Trans 2026")]),
    texto: [
      {
        paragrafos: [
          "A Jornada pela Visibilidade Trans é realizada anualmente pela Frente Trans de Londrina em parceria com a Universidade Estadual de Londrina (UEL), por meio do programa de extensão Práxis Itinerante, contando também com a colaboração do projeto de pesquisa Entretons e de outras organizações e instituições.",
          "A Jornada trabalha a visibilidade trans em duas dimensões complementares. A primeira, voltada à própria comunidade, compreende a importância do reconhecimento entre pares, do compartilhamento de experiências, da construção de vínculos e da constituição de um senso de pertencimento coletivo. A segunda diz respeito ao reconhecimento social das pessoas trans e travestis em sua humanidade, como sujeitos de direitos, produtoras de conhecimento, cultura e parte constitutiva da sociedade.",
          "Sua programação contempla mesas-redondas, rodas de conversa, oficinas, atividades artístico-culturais, exibições audiovisuais, manifestações públicas e espaços de organização política. Entre as discussões promovidas estão o acesso e a permanência na educação superior, o direito à saúde, o transfeminismo, a história do ativismo trans, as maternidades e paternidades trans, a produção artística e literária e as diferentes formas de manifestação da transfobia na sociedade brasileira.",
          "Em 2025, a Jornada foi realizada entre os dias 16 e 31 de janeiro, em referência ao Dia Nacional da Visibilidade Trans, celebrado em 29 de janeiro. Entre suas atividades estiveram a Marcha Trans por uma Vida Digna, realizada na região central de Londrina, a exibição do documentário *Indianara* e o lançamento da carta de reivindicação pela implementação de cotas para pessoas trans e travestis na UEL.",
          "A edição de 2026, realizada entre 23 de março e 8 de abril, em referência ao Dia Internacional da Visibilidade Trans, ampliou a ocupação de espaços culturais da cidade. A programação incluiu discussões sobre corpo, arte e política, oficinas de escrita criativa, atividades da cultura ballroom e a realização de uma Transassembleia dedicada à construção da política de ações afirmativas para pessoas trans e travestis na universidade.",
          "As atividades da Jornada são gratuitas e abertas à comunidade.",
        ],
      },
    ],
  },
  {
    id: "vagalumes",
    nome: "Projeto Vagalumes",
    curto: "Vagalumes",
    area: "Saúde mental",
    resumo: "Atendimento psicológico em condições acessíveis, com formação e supervisão de quem atende.",
    ficha: [
      { rotulo: "Com", valor: "Clínica Luminare" },
      { rotulo: "Para", valor: "População trans e travesti" },
      { rotulo: "Inclui", valor: "Atendimento, formação e supervisão; grupos terapêuticos e convivência previstos" },
    ],
    destaque: ["Saúde", "mental"],
    fontes: [],
    texto: [
      {
        paragrafos: [
          "O Projeto Vagalumes é uma iniciativa da Frente Trans de Londrina em parceria com a Clínica Luminare, voltada à promoção da saúde mental da população trans e travesti. O projeto viabiliza o acesso ao atendimento psicológico em condições acessíveis, a partir de demandas identificadas pelo coletivo e por sua rede de organizações e instituições parceiras.",
          "Sua concepção parte do entendimento de que as condições de saúde mental das pessoas trans estão relacionadas também às circunstâncias sociais em que suas vidas se desenvolvem. A discriminação, a violência, a precarização das condições de vida e a fragilização de vínculos familiares e comunitários são questões que precisam ser consideradas na prática clínica, sem que a identidade de gênero seja, ela própria, compreendida como uma condição patológica.",
          "Nesse sentido, o Vagalumes contempla a formação e a supervisão dos profissionais envolvidos nos atendimentos, contribuindo para o desenvolvimento de práticas psicológicas tecnicamente qualificadas, éticas e comprometidas com o respeito à autonomia e à diversidade das experiências trans.",
          "O projeto possui também uma dimensão coletiva, prevendo a possibilidade de constituição de grupos terapêuticos, atividades de convivência e outros espaços de escuta e elaboração compartilhada de experiências. Reconhece-se, assim, a importância dos vínculos comunitários e das relações de pertencimento na promoção da saúde mental.",
          "Por meio do Vagalumes, a Frente Trans busca estabelecer uma interlocução permanente com profissionais, clínicas, instituições de ensino e demais setores da Psicologia em Londrina, contribuindo para a qualificação do atendimento à população trans na cidade.",
        ],
      },
    ],
  },
  {
    id: "incidencia",
    nome: "Incidência Política e Advocacy",
    curto: "Incidência política",
    area: "Participação política",
    resumo: "Frente permanente: propostas, documentos técnicos e presença onde as políticas públicas são decididas.",
    ficha: [
      { rotulo: "Cotas trans na UEL", valor: "Desde novembro de 2024 · Grupo de Trabalho da Reitoria em 2025" },
      { rotulo: "Londrina", valor: "Conselho Municipal dos Direitos das Mulheres · 2ª secretária da Comissão Diretora (gestão 2026)" },
      { rotulo: "Paraná", valor: "Comitê LGBTI+ PR · biênio 2026–2028" },
    ],
    destaque: ["Conselhos", "e UEL"],
    fontes: so([ASSENTOS[0]?.fonte, ASSENTOS[1]?.fonte, fonteDe("UEL começa a discutir a criação de cotas trans")]),
    texto: [
      {
        paragrafos: [
          "A incidência política constitui uma frente permanente de atuação da organização. Seu trabalho consiste na articulação com diferentes setores da sociedade para a formulação, implementação e acompanhamento de políticas e iniciativas que assegurem à população trans o exercício de direitos fundamentais, especialmente nas áreas da saúde, educação, trabalho, renda, moradia, cultura e assistência social.",
          "Essa atuação envolve o diálogo com parlamentares, gestores públicos, secretarias municipais e estaduais, conselhos de direitos, instituições de ensino, empresas e organizações da sociedade civil. Entre os interlocutores da Frente Trans estão a Secretaria Municipal de Cultura, a Secretaria Municipal de Políticas para as Mulheres e a Secretaria Municipal de Assistência Social de Londrina, além de empresas como a Tata Consultancy Services (TCS), com as quais o coletivo busca construir possibilidades de cooperação.",
          "O trabalho de advocacy compreende a elaboração de propostas, documentos técnicos e reivindicações coletivas, o acompanhamento de processos decisórios, a participação em consultas e conferências públicas e a mobilização social em torno de pautas de interesse da população trans.",
        ],
      },
      {
        titulo: "Cotas trans na Universidade Estadual de Londrina",
        paragrafos: [
          "Uma das principais iniciativas de incidência política da Frente Trans é a mobilização pela implementação de uma política de ações afirmativas para pessoas trans e travestis na Universidade Estadual de Londrina.",
          "A reivindicação vem sendo conduzida pelo coletivo desde novembro de 2024, quando foi apresentada na II Conferência Municipal dos Direitos das Pessoas LGBTQIAPN+ de Londrina. Desde então, a Frente Trans tem articulado estudantes, docentes, servidores, movimentos sociais e setores da administração universitária em torno da proposta.",
          "O trabalho desenvolvido compreende a elaboração de uma carta pública de reivindicação, a mobilização da comunidade universitária, a participação no Grupo de Trabalho instituído pela Reitoria em 2025, o levantamento de experiências de ações afirmativas em outras universidades brasileiras, a produção de estudos técnicos e a elaboração de propostas normativas.",
          "Em interlocução com a Reitoria, o Comitê de Direitos Humanos e Ações Afirmativas (CDHAA) e o Serviço de Bem-Estar à Comunidade (SEBEC), a Frente Trans acompanha a tramitação da proposta nas instâncias deliberativas da universidade, defendendo uma política que contemple tanto o ingresso quanto as condições de permanência de pessoas trans e travestis na instituição.",
        ],
      },
      {
        titulo: "Participação e controle social",
        paragrafos: [
          "A Frente Trans também integra espaços institucionais de participação popular e controle social das políticas públicas.",
          "No âmbito municipal, possui representação no Conselho Municipal dos Direitos das Mulheres de Londrina (CMDM), pelo segmento dos movimentos de mulheres lésbicas, bissexuais, transexuais e travestis. Na gestão iniciada em 2026, sua representante integra também a Comissão Diretora do Conselho, ocupando o cargo de segunda secretária.",
          "No âmbito estadual, a organização foi eleita para compor, no biênio 2026–2028, o Comitê Intersetorial de Acompanhamento da Política de Promoção e Defesa dos Direitos de Lésbicas, Gays, Bissexuais, Travestis, Transexuais, Intersexuais e outras orientações sexuais, identidades e expressões de gênero do Estado do Paraná (Comitê LGBTI+ PR).",
          "A participação nesses espaços permite que as demandas da população trans sejam incorporadas aos processos de formulação, acompanhamento e avaliação das políticas públicas, assegurando a presença de suas próprias organizações nas instâncias de discussão e deliberação.",
          "A Frente Trans mantém, ainda, relações de cooperação com outras organizações e iniciativas locais, como a ONG DOCE, responsável pela realização da Parada LGBTI+ de Londrina, e o Front043, reconhecendo a importância da atuação articulada entre movimentos sociais, coletivos e agentes culturais.",
        ],
      },
    ],
  },
  {
    id: "travessias",
    nome: "Projeto Travessias Encruzilhadas",
    curto: "Travessias Encruzilhadas",
    area: "Literatura e arte",
    resumo: "Obra coletiva de dez pessoas trans, a ser publicada sob o selo da Frente. Contemplada em edital estadual.",
    ficha: [
      { rotulo: "Autorias", valor: "Dez pessoas trans" },
      { rotulo: "Edital", valor: "Outras Palavras · Chamamento Público nº 014/2026 · Publicações Coletivas" },
      { rotulo: "Por", valor: "Secretaria de Estado da Cultura do Paraná" },
    ],
    destaque: ["Edital", "014/2026"],
    fontes: [],
    texto: [
      {
        paragrafos: [
          "Travessias Encruzilhadas é um projeto editorial que reúne a produção literária e artística de dez pessoas trans, constituindo uma obra coletiva a ser publicada sob o selo da Frente Trans de Londrina.",
          "A publicação tem como matéria as experiências, os afetos, as inquietações e as lutas cotidianas de suas autorias. A proposta reconhece a pluralidade das experiências trans e a liberdade de cada participante para elaborar suas próprias narrativas, por meio da escrita e de diferentes linguagens artísticas.",
          "Ao investir na produção e na circulação dessas obras, o projeto busca enfrentar as desigualdades de acesso ao mercado editorial e aos espaços de difusão cultural, contribuindo também para o registro da memória e da produção intelectual e artística contemporânea da população trans.",
          "O projeto foi contemplado em 2026 pelo Edital de Apoio a Publicações Independentes – Outras Palavras (Chamamento Público nº 014/2026), da Secretaria de Estado da Cultura do Paraná, na categoria de Publicações Coletivas.",
        ],
      },
    ],
    // obrigatório pelo edital: fica sempre visível, não só no texto completo
    credito:
      "PROJETO APROVADO PELA SECRETARIA DE ESTADO DA CULTURA – GOVERNO DO PARANÁ, COM RECURSOS DA POLÍTICA NACIONAL ALDIR BLANC DE FOMENTO À CULTURA, MINISTÉRIO DA CULTURA – GOVERNO FEDERAL.",
  },
  {
    id: "trava",
    nome: "Mostra de Arte TRAVA",
    curto: "Mostra TRAVA",
    area: "Cultura",
    resumo: "Arte de pessoas trans e travestis nos espaços culturais da cidade. Primeira edição em 2022, na Concha Acústica.",
    ficha: [
      { rotulo: "Desde", valor: "2022" },
      { rotulo: "Onde", valor: "Concha Acústica de Londrina" },
      { rotulo: "Com", valor: "Projeto Tela Trans" },
    ],
    destaque: ["Mostra", "2022"],
    fontes: so([fonteDe("Primeira Mostra de Arte TRAVA")]),
    texto: [
      {
        paragrafos: [
          "A Mostra de Arte TRAVA é uma iniciativa cultural da Frente Trans de Londrina dedicada à circulação e à valorização de produções artísticas de pessoas trans e travestis.",
          "Realizada pela primeira vez em 2022, com atividades na Concha Acústica de Londrina, a Mostra promoveu a exibição pública de produções audiovisuais dirigidas e protagonizadas por pessoas trans, em articulação com o projeto Tela Trans.",
          "A iniciativa reivindica a presença de artistas trans nos espaços culturais da cidade e o reconhecimento de sua produção artística, compreendendo o acesso à cultura tanto pela perspectiva da fruição quanto pelo direito à criação, à produção e à circulação de obras.",
        ],
      },
    ],
  },
  {
    id: "defesa-pessoal",
    nome: "Oficina de defesa pessoal para pessoas trans",
    curto: "Defesa pessoal",
    area: "Saúde e autocuidado",
    resumo: "Oficina de 29 de novembro de 2026, no Zerão, para fortalecer a autonomia e a segurança da população trans.",
    ficha: [
      { rotulo: "Quando", valor: "29 de novembro de 2026, das 15h às 17h" },
      { rotulo: "Onde", valor: "Zerão, Londrina" },
      { rotulo: "Ministrada por", valor: "Mandy Landucci" },
    ],
    destaque: ["Oficina", "2026"],
    fontes: [],
    texto: [
      {
        paragrafos: [
          "No dia 29 de novembro de 2026, a Frente Trans Londrina realizou uma oficina de defesa pessoal voltada para pessoas trans da comunidade de Londrina. A atividade aconteceu no Zerão, das 15h às 17h, e foi ministrada por Mandy Landucci, reunindo participantes em um espaço de aprendizado, troca de experiências e fortalecimento coletivo.",
          "A oficina teve início com uma apresentação entre todas as pessoas presentes, criando um ambiente acolhedor e propício para a construção de confiança entre o grupo. Em seguida, foi realizada uma conversa sobre os principais pilares da defesa pessoal, abordando conceitos fundamentais relacionados à prevenção, percepção de riscos, autocuidado e tomada de decisões em situações de ameaça.",
          "Após um momento de alongamento e aquecimento, as atividades práticas foram iniciadas com a apresentação de conceitos básicos de guarda, defesa, chutes e socos. Ao longo da tarde, as pessoas participantes puderam aprender e praticar técnicas de liberação de agarrões nos braços, saídas de situações de enforcamento e formas de escapar de abraços e contenções pela frente e pelas costas.",
          "Também foram trabalhadas introduções a técnicas de torção voltadas para a fuga de situações de risco, sempre com foco na proteção da integridade física e na criação de oportunidades para buscar segurança. Durante toda a atividade, foi reforçada a importância do treinamento constante para o aprimoramento dos movimentos e da preparação necessária para que essas técnicas possam ser utilizadas com eficiência caso haja necessidade.",
          "Outro tema abordado foi a importância da prática regular de exercícios físicos para o desenvolvimento do condicionamento corporal, da resistência e da coordenação motora, aspectos que contribuem significativamente para a capacidade de reação e autoproteção.",
          "Mais do que uma atividade prática, a oficina representou um momento de fortalecimento da autonomia e da segurança da população trans, promovendo conhecimento, acolhimento e ferramentas que podem auxiliar na preservação da integridade física e do bem-estar das pessoas participantes.",
        ],
      },
    ],
  },
];

export const FOTOS_JORNADA_2025 = "https://projetos.uel.br/praxis/jornada-pela-visibilidade-trans-2025/";
