export type Guest = {
  month: string;
  name: string;
  image: string;
  alt: string;
  program: readonly string[];
  prices: readonly { label: string; value: string }[];
  date: string;
  bio: readonly string[];
};

export const convidados = {
  title: "Nossos Convidados",
  intro: [
    "No Vilela Vianna Estúdios, acreditamos que a formação de um ator também acontece na troca com outros artistas, outras trajetórias e outras maneiras de enxergar a profissão.",
    "Por isso, ao longo do ano, queremos receber convidados especiais com regularidade (sempre que possível, um novo profissional a cada mês) para compartilhar experiências, conhecimentos e perspectivas sobre a atuação e o mercado artístico.",
    "A programação pode incluir atores, diretores, preparadores, diretores de elenco, roteiristas e outros profissionais do teatro e do audiovisual. Cada encontro tem uma proposta própria, para que nossos alunos ampliem não só a sua caixa de ferramentas como atores, mas também a compreensão sobre a profissão e seus caminhos.",
  ],
  guests: [] as Guest[],
} as const;
