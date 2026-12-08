import { FadeIn } from "@/components/motion/FadeIn";
import { FotoColada } from "@/components/motion/FotoColada";
import { Bloco } from "@/components/ui/Bloco";
import { Button } from "@/components/ui/Button";
import { Paragraphs } from "@/components/ui/Rich";
import { Rotulo } from "@/components/ui/Rotulo";
import { Titulo } from "@/components/ui/Titulo";
import type { Guest } from "@/content/convidados";
import { whatsappLink } from "@/content/site";
import type { Cor } from "@/content/theme";

/** Um bloco por convidado (foto colada, preços, programação e bio); usado na seção Convidados da Escola. */
export function Convidados({ guests, cores = ["amarelo", "laranja"] }: { guests: readonly Guest[]; cores?: Cor[] }) {
  return (
    <>
    {guests.map((guest, gi) => (
      <Bloco key={guest.name} cor={cores[gi % cores.length]}>
        <div className="container-page py-24 md:py-32">
          <FadeIn>
            <Rotulo>Convidada de {guest.month.replace("/", " · ")}</Rotulo>
          </FadeIn>
          <Titulo as="h3" size="l" serif={guest.name} className="mt-6" />

          <div className="mt-14 grid gap-14 md:mt-20 md:grid-cols-12 md:gap-16">
            <div className="md:col-span-5">
              <div className="space-y-10 md:sticky md:top-28">
                <FotoColada
                  src={guest.image}
                  alt={guest.alt}
                  aspect="aspect-[4/5]"
                  sizes="(min-width: 768px) 40vw, 100vw"
                  position="50% 25%"
                  moldura
                  giro={-1.5}
                  className="mx-auto max-w-md"
                />
                <FadeIn className="bg-creme p-6 shadow-[var(--shadow-plano)] md:p-8">
                  <dl className="divide-y-2 divide-vinho">
                    {guest.prices.map((p) => (
                      <div key={p.label} className="flex items-baseline justify-between gap-4 py-4 first:pt-0">
                        <dt className="text-legenda font-bold">{p.label}</dt>
                        <dd className="font-display text-display-s">{p.value}</dd>
                      </div>
                    ))}
                    <div className="flex items-baseline justify-between gap-4 py-4">
                      <dt className="text-legenda font-bold">Data</dt>
                      <dd className="bg-amarelo px-2 py-0.5 text-right font-bold">{guest.date}</dd>
                    </div>
                  </dl>
                  <Button
                    href={whatsappLink(`Olá! Tenho interesse nos encontros com ${guest.name} (${guest.month}).`)}
                    className="mt-4 w-full justify-center"
                  >
                    Quero participar
                  </Button>
                </FadeIn>
              </div>
            </div>

            <div className="md:col-span-6 md:col-start-7">
              <FadeIn>
                <h3 className="rotulo">A programação</h3>
                <Paragraphs items={guest.program} className="mt-6 text-corpo" />
              </FadeIn>
              <FadeIn className="mt-14 border-t-2 border-vinho pt-14">
                <h3 className="rotulo">Quem é {guest.name}</h3>
                <Paragraphs items={guest.bio} className="mt-6 text-corpo" />
              </FadeIn>
            </div>
          </div>
        </div>
      </Bloco>
    ))}
    </>
  );
}
