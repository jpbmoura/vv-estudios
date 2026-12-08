import type { Peca } from "@/content/brand";
import { whatsappLink } from "@/content/site";
import type { Cor } from "@/content/theme";
import { FadeIn } from "../motion/FadeIn";
import { Bloco } from "./Bloco";
import { Button } from "./Button";
import { Recorte } from "./Recorte";
import { Rotulo } from "./Rotulo";
import { Titulo } from "./Titulo";

/** Chamada final das páginas: convite para agendar uma aula, num bloco de cor com um recorte. */
export function CtaBand({
  sans,
  title = "Venha nos conhecer e agende a sua aula.",
  eyebrow = "Próximo ato",
  cor = "rosa",
  peca = "aplauso",
}: {
  sans?: string;
  title?: string;
  eyebrow?: string;
  /** use uma cor diferente do bloco imediatamente acima */
  cor?: Exclude<Cor, "azul" | "vermelho" | "vinho">;
  peca?: Peca;
}) {
  return (
    <Bloco cor={cor}>
      <div className="container-page relative grid items-center gap-10 py-24 md:grid-cols-12 md:py-32">
        <div className="md:col-span-8">
          <FadeIn y={10}>
            <Rotulo>{eyebrow}</Rotulo>
          </FadeIn>
          <Titulo sans={sans} serif={title} className="mt-6 max-w-[18ch]" />
          <FadeIn delay={0.25} className="mt-10 flex flex-wrap gap-4">
            <Button href={whatsappLink("Olá! Gostaria de agendar uma aula no Vilela Vianna Estúdios.")}>Agende sua aula</Button>
            <Button href="/planos" variant="outline">
              Ver planos
            </Button>
          </FadeIn>
        </div>
        <Recorte
          nome={peca}
          tipo="adesivo"
          decorativo
          giro={6}
          delay={0.2}
          descola
          sizes="(min-width: 768px) 25vw, 50vw"
          className="mx-auto w-44 md:col-span-3 md:col-start-10 md:w-full md:max-w-64"
        />
      </div>
    </Bloco>
  );
}
