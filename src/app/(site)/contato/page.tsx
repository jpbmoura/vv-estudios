import type { Metadata } from "next";
import { FadeIn } from "@/components/motion/FadeIn";
import { FotoColada } from "@/components/motion/FotoColada";
import { Button } from "@/components/ui/Button";
import { ContactList } from "@/components/ui/ContactList";
import { Fita } from "@/components/ui/Fita";
import { PageHero } from "@/components/ui/PageHero";
import { contato } from "@/content/contato";
import { site, whatsappLink } from "@/content/site";
import { ponto } from "@/lib/texto";

export const metadata: Metadata = {
  title: contato.title,
  description: contato.intro,
};

export default function ContatoPage() {
  return (
    <>
      <PageHero cor="rosa" rotulo="Fale conosco · Seg a sex · 19h" title={ponto(contato.title)} peca="microfone" pecaGiro={6}>
        <p>{contato.intro}</p>
      </PageHero>

      <section className="container-page grid gap-14 pt-36 pb-24 md:grid-cols-12 md:gap-16 md:pt-44 md:pb-32">
        <div className="md:col-span-6">
          <FadeIn>
            <ContactList />
          </FadeIn>
          <FadeIn delay={0.15} className="mt-10 flex flex-wrap gap-4">
            <Button href={whatsappLink("Olá! Gostaria de agendar uma aula no Vilela Vianna Estúdios.")}>Fale conosco no WhatsApp</Button>
            <Button href={site.mapsHref} variant="outline">
              Como chegar
            </Button>
          </FadeIn>
        </div>
        <FotoColada
          src="/images/fachada.png"
          alt={contato.facadeAlt}
          sizes="(min-width: 768px) 40vw, 100vw"
          moldura
          fita="ambas"
          giro={1.5}
          className="mx-auto w-full max-w-md md:col-span-5 md:col-start-8"
        />
      </section>

      <section className="container-page pb-24 md:pb-32">
        <FadeIn className="relative bg-creme p-2.5 shadow-[var(--shadow-recorte)] md:p-3.5">
          <Fita tipo="longa" giro={-4} className="-top-5 left-1/2 w-48 -translate-x-1/2 md:w-64" />
          <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/9] md:aspect-[21/9]">
            <iframe
              title={`Mapa: ${site.address.street}, ${site.address.city}`}
              src={site.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </FadeIn>
      </section>
    </>
  );
}
