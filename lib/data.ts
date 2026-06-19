/**
 * Conteúdo do site. Marca pessoal: operação + dados + soluções.
 * Tecnologia é ferramenta; o foco é resolver problemas reais.
 */

export const profile = {
  name: "Ryckelmy Fernandes",
  role: "Operações · Dados · Soluções",
  location: "Ituiutaba — MG, Brasil",
  email: "ryckelmyfernandes3@gmail.com",
  linkedin: "https://www.linkedin.com/in/ryckelmy-fernandes-7532b12a4",
  github: "https://github.com/ryckelmyfernandes3",
  resumeUrl: "/curriculo-ryckelmy-fernandes.pdf",
} as const;

export const hero = {
  title: "Enquanto muitos viam apenas planilhas, eu comecei a enxergar oportunidades.",
  subtitle:
    "Da operação de uma farmácia ao desenvolvimento de sistemas inteligentes para tomada de decisão. Minha trajetória sempre foi guiada pela curiosidade, pelos dados e pela busca por soluções melhores.",
};

export const closing = "Nunca quis apenas criar sistemas. Sempre quis resolver problemas.";

/** Minha história — narrativa real, na voz do Ryckelmy (emoção e humanidade). */
export const story: string[] = [
  "Sempre fui apaixonado por tecnologia. Quando criança e adolescente, passava horas mergulhado em jogos e filmes de ficção científica. Battlefield, Counter-Strike e tantas outras franquias despertavam em mim uma curiosidade enorme sobre como as coisas funcionavam por trás das telas. Naquela época eu não imaginava que, anos depois, essa curiosidade se tornaria uma das minhas maiores ferramentas profissionais.",
  "Minha primeira grande oportunidade veio na Drogasil. Entrei como operador de caixa e, em poucos meses, fui promovido a balconista. Foi ali que descobri uma paixão inesperada: o ambiente farmacêutico e a complexidade da operação de uma loja.",
  "Com pouco mais de seis meses na função, fui indicado para o processo seletivo interno de supervisor. Na época eu tinha apenas 19 anos e ainda não atendia ao requisito de idade. Assim que completei 20, fui indicado de novo e consegui a vaga — sendo um dos destaques do processo.",
  "Como supervisor, passei por diferentes modelos de loja e aprendi a lidar com pessoas, processos e decisões diárias: conferência de cofres, gestão dos caixas, compras, notas fiscais, chamados, coordenação de equipe. Mais do que liderança, aprendi que uma operação eficiente depende de organização e informação.",
  "Algum tempo depois, decidi mudar de cidade e recomeçar em Ituiutaba. Minha intenção era voltar para a rotina de balconista, mas o destino tinha outros planos: recebi o convite para integrar a equipe administrativa das Farmácias Cruzeiro.",
  "Foi uma virada na minha visão sobre o varejo. Passei a atuar na Prevenção de Perdas e pude enxergar a operação de uma rede inteira — entendendo como decisões estratégicas viram resultado financeiro.",
  "Um dos trabalhos que mais me orgulham foi com os produtos próximos ao vencimento. Conseguimos sair de uma média de cerca de R$ 8.500 para mais de R$ 70.000 mensais em receita com esses itens, ampliando estoque sem elevar as perdas na mesma proporção.",
  "Mas havia algo que sempre me acompanhou desde criança: a curiosidade. Enquanto muitos enxergavam apenas planilhas, eu enxergava oportunidades.",
  "Foi essa inquietação que me levou a conhecer as inteligências artificiais. Descobri que elas poderiam ser muito mais do que ferramentas de conversa: poderiam acelerar análises, automatizar processos e transformar dados brutos em decisões claras.",
  "Comecei criando páginas simples para visualizar informações de um jeito mais intuitivo. Depois conheci o Claude e o Claude Code, que abriram uma porta completamente nova. Mesmo sem formação tradicional em desenvolvimento, consegui construir sistemas que automatizam tarefas que antes exigiam horas de trabalho manual.",
  "Mas minha motivação nunca foi programar por programar. Sempre foi facilitar a vida das pessoas. Pra mim, uma boa ferramenta é aquela que tanto o diretor quanto quem acabou de entrar na empresa conseguem entender.",
  "Foi assim que nasceu minha paixão por Business Intelligence. Empresas que sabem interpretar seus dados conseguem enxergar oportunidades, antecipar riscos e decidir com muito mais segurança.",
  "E foi essa visão que me levou à Engenharia de Produção. Eu procurava uma graduação que reunisse gestão, negócios, projetos, processos e tecnologia — e encontrei um curso que forma gente capaz de liderar equipes, entender operações complexas e otimizar sistemas inteiros. Foi amor à primeira vista.",
];

export const storyPullQuote =
  "Hoje enxergo os dados como os antigos navegadores enxergavam as estrelas: eles apontam o caminho.";

/** Minha história — timeline (cargo + aprendizado). */
export interface JourneyStep {
  role: string;
  learned: string;
}
export const journey: JourneyStep[] = [
  { role: "Operador de Caixa", learned: "Aprendi que quem está na operação conhece problemas que nenhum relatório mostra." },
  { role: "Balconista", learned: "Descobri a importância dos detalhes." },
  { role: "Supervisor", learned: "Aprendi que liderar é tomar decisões diariamente." },
  { role: "Administração", learned: "Passei a enxergar a operação como um sistema completo." },
  { role: "Prevenção de Perdas", learned: "Descobri que dados escondem oportunidades." },
  { role: "Inteligência Artificial", learned: "Percebi que poderia construir as ferramentas que eu sempre quis usar." },
  { role: "Engenharia de Produção", learned: "Encontrei uma formação capaz de unir pessoas, processos, tecnologia e negócios." },
];

/** Como eu penso — framework mental. */
export const mindFlow: string[] = [
  "Vejo um problema",
  "Faço perguntas",
  "Entendo o processo",
  "Analiso os dados",
  "Identifico padrões",
  "Crio uma solução",
  "Automatizo",
  "Melhoro continuamente",
];

/** Impacto — storytelling. */
export interface ImpactStep {
  key: string;
  text: string;
}
export const impact: ImpactStep[] = [
  { key: "Antes", text: "Receita média com produtos próximos ao vencimento: cerca de R$ 8.500 por mês." },
  { key: "Ação", text: "Mudança de processos, monitoramento de perto e gestão ativa dos itens." },
  { key: "Resultado", text: "Mais de R$ 70.000 por mês em receita média." },
  { key: "Impacto", text: "Maior capacidade de estoque sem crescimento proporcional das perdas." },
];
export const impactFrom = "R$ 8.500";
export const impactTo = "R$ 70.000+";

/** Projetos — problema → solução → impacto → tecnologias → demo. */
export type ProjectStatus = "Ativo" | "Demonstração" | "Em desenvolvimento" | "Planejado";
export interface Project {
  id: string;
  name: string;
  kind: string;
  problema: string;
  solucao: string;
  impacto: string;
  tech: string[];
  status: ProjectStatus;
  demoUrl?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "orion",
    name: "ORION Suprimentos",
    kind: "Plataforma de inteligência de abastecimento",
    problema: "Processos de abastecimento dependem de análises demoradas e descentralizadas.",
    solucao: "Plataforma para análise de suprimentos, estoque, cobertura e reposição.",
    impacto: "Maior controle operacional e suporte à tomada de decisão.",
    tech: ["Next.js", "Supabase", "PostgreSQL", "Resend"],
    status: "Ativo",
    demoUrl: "https://orion-suprimentos.vercel.app/",
    featured: true,
  },
  {
    id: "sapp",
    name: "SAPP",
    kind: "Sistema de Auditoria e Prevenção de Perdas",
    problema: "Informações críticas escondidas em dezenas de planilhas.",
    solucao: "Centralização de indicadores e geração de planos de ação.",
    impacto: "Tomada de decisão mais rápida e assertiva.",
    tech: ["HTML", "CSS", "JavaScript", "Chart.js"],
    status: "Demonstração",
    demoUrl: "https://saas-prevent-loss.vercel.app",
  },
  {
    id: "stockvision",
    name: "StockVision",
    kind: "Saúde do estoque",
    problema: "Decisões de compra e reposição baseadas em palpite, não em dados.",
    solucao: "Giro, cobertura, curva ABC e estoque parado num só lugar.",
    impacto: "Reposição na hora certa, menos capital parado.",
    tech: ["Next.js", "PostgreSQL"],
    status: "Em desenvolvimento",
  },
  {
    id: "transferai",
    name: "TransferAI",
    kind: "Remanejamento entre lojas",
    problema: "Excesso numa loja e ruptura na outra, ao mesmo tempo.",
    solucao: "Detecta o excesso, prevê a ruptura e sugere a transferência.",
    impacto: "Menos compra desnecessária, melhor distribuição.",
    tech: ["Next.js", "Análise de dados"],
    status: "Em desenvolvimento",
  },
  {
    id: "margin",
    name: "Margin Analytics",
    kind: "Margem e rentabilidade",
    problema: "Faturar muito sem saber onde realmente está o lucro.",
    solucao: "Margem por categoria e performance comercial para apoiar pricing e mix.",
    impacto: "Decisões de preço e mix com base em rentabilidade real.",
    tech: ["BI", "SQL"],
    status: "Planejado",
  },
];

/** Ecossistema — todos convergem para inteligência operacional. */
export const ecosystem = ["SAPP", "ORION", "StockVision", "TransferAI", "Margin Analytics"];

/** O que aprendi trabalhando em farmácia. */
export const learnings: string[] = [
  "Dados contam histórias.",
  "Processos importam mais que ferramentas.",
  "Pessoas vêm antes dos sistemas.",
  "Tecnologia deve simplificar.",
  "Curiosidade é vantagem competitiva.",
];

export const navLinks = [
  { href: "#historia", label: "História" },
  { href: "#mente", label: "Como penso" },
  { href: "#projetos", label: "Projetos" },
  { href: "#ecossistema", label: "Ecossistema" },
  { href: "#contato", label: "Contato" },
];
