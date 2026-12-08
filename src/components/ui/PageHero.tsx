import type { Peca } from "@/content/brand";
import { corEscura, textoPequenoOk, type Cor } from "@/content/theme";
import { FadeIn } from "../motion/FadeIn";
import { Bloco } from "./Bloco";
import { Recorte } from "./Recorte";
import { Rotulo } from "./Rotulo";
import { Titulo } from "./Titulo";

type Props = {
  /** cor-assinatura da página (content/theme.ts) */
  cor: Cor;
  rotulo: string;
  /** 1ª voz do título (Special Gothic Bold), opcional */
  sans?: string;
  /** fecho do título em Abril */
  title: string;
  /** recorte que sangra para fora do bloco, à direita */
  peca?: Peca;
  pecaGiro?: number;
  children?: React.ReactNode;
};

/**
 * Abertura das páginas internas: bloco na cor da página, rótulo, título em duas vozes,
 * linha-fina e um recorte grande colando por cima da borda.
 */
export function PageHero({ cor, rotulo, sans, title, peca, pecaGiro = -4, children }: Props) {
  const lead = textoPequenoOk(cor) ? "" : "bg-creme px-4 py-3 text-vinho";
  return (
    <Bloco cor={cor} sangra={!!peca} className="pt-14 pb-20 md:pt-24 md:pb-32">
      <div className="container-page relative grid items-end gap-10 md:grid-cols-12">
        <div className={peca ? "md:col-span-8" : "md:col-span-11"}>
          <FadeIn hero y={10}>
            <Rotulo tarja={corEscura(cor) ? "amarelo" : cor === "amarelo" ? "creme" : undefined}>{rotulo}</Rotulo>
          </FadeIn>
          <Titulo as="h1" immediate delay={0.08} size="l" sans={sans} serif={title} className="mt-6 max-w-[14ch]" />
          {children && (
            <FadeIn hero delay={0.45} className={`mt-8 max-w-2xl text-lead ${lead}`}>
              {children}
            </FadeIn>
          )}
        </div>
        {peca && (
          <Recorte
            nome={peca}
            immediate
            priority
            decorativo
            delay={0.35}
            giro={pecaGiro}
            sizes="(min-width: 768px) 22vw, 40vw"
            className="pointer-events-none -mb-36 ml-auto w-40 justify-self-end sm:w-48 md:col-span-4 md:-mb-48 md:w-full md:max-w-72"
          />
        )}
      </div>
    </Bloco>
  );
}
