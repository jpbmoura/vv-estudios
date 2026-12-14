import type { Metadata } from "next";
import { FadeIn } from "@/components/motion/FadeIn";
import { ParceiroCard } from "@/components/parcerias/ParceiroCard";
import { Bloco } from "@/components/ui/Bloco";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Recorte } from "@/components/ui/Recorte";
import { Paragraphs } from "@/components/ui/Rich";
import { Rotulo } from "@/components/ui/Rotulo";
import { Titulo } from "@/components/ui/Titulo";
import { parcerias } from "@/content/parcerias";
import { whatsappLink } from "@/content/site";

export const metadata: Metadata = {
  title: parcerias.title,
  description: parcerias.intro,
};

export default function ParceriasPage() {
  return (
    <>
      <PageHero
        cor="azul"
        rotulo={parcerias.title}
        sans={parcerias.hero.sans}
        title={parcerias.hero.serif}
        peca="enquadramento"
        pecaGiro={-4}
      >
        <p>{parcerias.intro}</p>
      </PageHero>

      {/* Nossos parceiros: um card por benefício */}
      <section className="container-page pt-36 pb-24 md:pt-44 md:pb-32">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <FadeIn>
              <Rotulo as="h2" numero={1}>Nossos parceiros</Rotulo>
            </FadeIn>
            <FadeIn delay={0.1} className="mt-6">
              <p className="max-w-[32ch] text-lead font-bold">{parcerias.convite}</p>
            </FadeIn>
          </div>
        </div>
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 md:mt-16 md:gap-10 lg:gap-x-14 lg:gap-y-12">
          {parcerias.parceiros.map((p, i) => (
            <li key={p.nome}>
              <ParceiroCard parceiro={p} indice={i} />
            </li>
          ))}
        </ul>
      </section>

      {/* Como usar o benefício */}
      <Bloco cor="amarelo">
        <div className="container-page grid items-center gap-8 py-20 md:grid-cols-12 md:py-24">
          <div className="md:col-span-8">
            <FadeIn>
              <Rotulo numero={2}>Como usar</Rotulo>
            </FadeIn>
            <Titulo size="s" serif={parcerias.vinculo.title} className="mt-6 max-w-[24ch]" />
            <FadeIn delay={0.15} className="mt-6">
              <p className="max-w-xl text-corpo">{parcerias.vinculo.body}</p>
            </FadeIn>
          </div>
          <FadeIn delay={0.2} className="md:col-span-4 md:justify-self-end">
            <Button href={whatsappLink("Olá! Faço parte de uma instituição parceira e quero me inscrever com meu benefício.")}>
              {parcerias.vinculo.cta}
            </Button>
          </FadeIn>
        </div>
      </Bloco>

      {/* Programa de parcerias */}
      <Bloco cor="laranja" sangra>
        <div className="container-page grid items-center gap-12 py-24 md:grid-cols-12 md:py-32">
          <div className="md:col-span-7">
            <FadeIn>
              <Rotulo numero={3}>Programa de parcerias</Rotulo>
            </FadeIn>
            <Titulo sans={parcerias.crescer.title.sans} serif={parcerias.crescer.title.serif} className="mt-6" />
            <FadeIn delay={0.15} className="mt-8">
              <Paragraphs items={parcerias.crescer.body} className="max-w-xl text-corpo" />
            </FadeIn>
            <FadeIn delay={0.25} className="mt-10">
              <Button href={whatsappLink("Olá! Quero conhecer o programa de parcerias do Vilela Vianna Estúdios.")}>{parcerias.crescer.cta}</Button>
            </FadeIn>
          </div>
          <Recorte
            nome="reverencia-2"
            tipo="adesivo"
            decorativo
            descola
            giro={6}
            sizes="260px"
            className="mx-auto w-40 md:col-span-4 md:col-start-9 md:w-60"
          />
        </div>
      </Bloco>
    </>
  );
}
