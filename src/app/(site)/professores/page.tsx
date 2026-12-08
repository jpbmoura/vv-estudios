import type { Metadata } from "next";
import { FadeIn } from "@/components/motion/FadeIn";
import { FotoColada } from "@/components/motion/FotoColada";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Paragraphs } from "@/components/ui/Rich";
import { Rotulo } from "@/components/ui/Rotulo";
import { Titulo } from "@/components/ui/Titulo";
import { professores } from "@/content/professores";
import { ponto } from "@/lib/texto";

export const metadata: Metadata = {
  title: professores.title,
  description: professores.intro,
};

export default function ProfessoresPage() {
  return (
    <>
      <PageHero cor="laranja" rotulo="Equipe" title={ponto(professores.title)} peca="batuta" pecaGiro={-6}>
        <p>{professores.intro}</p>
      </PageHero>

      <div className="container-page pt-28 pb-16 md:pt-36 md:pb-24">
        {professores.people.map((person, i) => {
          const flip = i % 2 === 1;
          return (
            <article key={person.name} className="grid gap-12 border-t-2 border-vinho py-16 first:border-t-0 md:grid-cols-12 md:gap-16 md:py-24">
              <div className={`md:col-span-5 ${flip ? "md:order-2 md:col-start-8" : ""}`}>
                <div className="md:sticky md:top-28">
                  {/* Fotos reais: moldura de papel e fita, sem filtro */}
                  <FotoColada
                    src={person.image}
                    alt={person.alt}
                    aspect="aspect-[4/5]"
                    sizes="(min-width: 768px) 40vw, 100vw"
                    position="50% 20%"
                    priority={i === 0}
                    moldura
                    giro={flip ? 1.5 : -1.5}
                    fita={flip ? "direita" : "esquerda"}
                    className="mx-auto max-w-md"
                  />
                </div>
              </div>
              <div className={`md:col-span-6 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-7"}`}>
                <FadeIn>
                  <Rotulo numero={i + 1}>{person.role}</Rotulo>
                </FadeIn>
                <Titulo as="h2" serif={person.name} className="mt-6" />
                <FadeIn delay={0.15} className="mt-8">
                  <Paragraphs items={person.bio} className="text-corpo" />
                </FadeIn>
              </div>
            </article>
          );
        })}
      </div>

      <CtaBand cor="lima" title="Aprenda com quem está em cena." peca="aplauso" />
    </>
  );
}
