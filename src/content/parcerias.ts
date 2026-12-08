export type Parceiro = {
  nome: string;
  publico: "associados" | "agenciados";
  /** em % */
  desconto: number;
  /** quando chegar o logo oficial; sem ele, o nome vira o logotipo */
  logo?: { src: string; w: number; h: number };
};

export const parcerias = {
  title: "Parcerias e benefícios",
  hero: { sans: "Parcerias que ampliam", serif: "possibilidades." },
  intro:
    "Acreditamos no poder das conexões. Por isso, estabelecemos parcerias com instituições e agências que compartilham do nosso compromisso com o desenvolvimento artístico e profissional.",
  convite: "Conheça nossos parceiros e aproveite condições exclusivas para treinar com a gente.",
  nota: "Desconto válido para todos os planos e aulas.",
  parceiros: [
    { nome: "APEP", publico: "associados", desconto: 30 },
    { nome: "Take Agency", publico: "agenciados", desconto: 10 },
    { nome: "Armazém Models", publico: "agenciados", desconto: 10 },
  ] as Parceiro[],
  vinculo: {
    title: "Faz parte de uma das nossas instituições parceiras?",
    body: "Informe seu vínculo no momento da inscrição para ter acesso ao seu benefício exclusivo.",
    cta: "Agendar com meu benefício",
  },
  crescer: {
    title: { sans: "Vamos crescer", serif: "juntos?" },
    body: [
      "Sua empresa, agência, instituição de ensino ou associação também pode oferecer benefícios exclusivos aos seus colaboradores, alunos, associados ou agenciados.",
      "Entre em contato e conheça nosso programa de parcerias.",
    ],
    cta: "Fale sobre parcerias",
  },
  /** aviso logo abaixo dos preços, na página de Planos */
  avisoPlanos: {
    pergunta: "Você faz parte de uma das nossas instituições parceiras?",
    link: "Confira seus benefícios exclusivos",
  },
} as const;

/** Mensagem pronta para o WhatsApp: o vínculo já vai informado na inscrição. */
export function mensagemBeneficio(p: Parceiro) {
  const vinculo = p.publico === "associados" ? "associado(a) da" : "agenciado(a) da";
  return `Olá! Sou ${vinculo} ${p.nome} e quero usar meu benefício de ${p.desconto}% de desconto.`;
}
