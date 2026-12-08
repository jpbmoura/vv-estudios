import { home } from "@/content/home";
import { FadeIn } from "../motion/FadeIn";
import { Bloco } from "../ui/Bloco";
import { Fita } from "../ui/Fita";
import { Recorte } from "../ui/Recorte";
import { Rotulo } from "../ui/Rotulo";
import { Titulo } from "../ui/Titulo";

/**
 * Abertura da home, como a capa do brandbook: papel rosa, título em duas vozes e o Davi
 * fazendo bola de chiclete, colado com fita, sangrando para a seção de baixo.
 * Tudo em CSS (sem esperar hidratação) e sincronizado com a intro.
 */
export function HomeHero() {
  return (
    <Bloco cor="rosa" sangra className="flex min-h-[calc(100svh-5rem)] flex-col justify-center pt-12 pb-16 md:pt-16">
      <div className="container-page relative grid items-center gap-8 md:grid-cols-12">
        <div className="md:col-span-7 lg:col-span-8">
          <FadeIn hero y={10}>
            <Rotulo>{home.hero.eyebrow}</Rotulo>
          </FadeIn>
          <Titulo
            as="h1"
            immediate
            delay={0.08}
            size="xl"
            sans={home.hero.headline.sans}
            serif={home.hero.headline.serif}
            className="mt-6 max-w-[11ch] text-[clamp(3.4rem,1.6rem+6.4vw,7.5rem)]"
          />
          <FadeIn hero delay={0.55} className="mt-8 max-w-xl text-lead">
            <p>{home.hero.sub}</p>
          </FadeIn>
          <FadeIn hero delay={0.8} className="rotulo mt-12 flex items-center gap-3">
            Role para conhecer <span aria-hidden className="seta-pula text-base">↓</span>
          </FadeIn>
        </div>

        <div className="relative mx-auto w-56 sm:w-64 md:col-span-5 md:-mb-40 md:w-full md:max-w-[22rem] lg:col-span-4">
          <Recorte nome="david-chiclete" immediate priority delay={0.3} giro={4} sizes="(min-width: 768px) 30vw, 60vw" />
          <Fita immediate tipo="curta" delay={0.65} giro={-18} className="-top-2 -left-8 w-32 md:w-40" />
        </div>
      </div>
    </Bloco>
  );
}
