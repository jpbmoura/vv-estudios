import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { Bloco } from "@/components/ui/Bloco";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { PriceCard } from "@/components/ui/PriceCard";
import { Paragraphs } from "@/components/ui/Rich";
import { Recorte } from "@/components/ui/Recorte";
import { Rotulo } from "@/components/ui/Rotulo";
import { Serie } from "@/components/ui/Serie";
import { Titulo } from "@/components/ui/Titulo";
import { parcerias } from "@/content/parcerias";
import { planos } from "@/content/planos";
import { ponto } from "@/lib/texto";

export const metadata: Metadata = {
  title: planos.title,
  description: planos.intro,
};

export default function PlanosPage() {
  // O pacote de 10 aulas é o "série de dez" da marca: vai em destaque
  const destaque = planos.monthly.findIndex((p) => p.title.includes("10"));

  return (
    <>
      <PageHero cor="amarelo" rotulo="Preços de inauguração" title={ponto(planos.title)} peca="halter" pecaGiro={-8}>
        <p>{planos.intro}</p>
      </PageHero>

      <section className="container-page pt-36 pb-24 md:pt-44 md:pb-32">
        <FadeIn className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b-2 border-vinho pb-6">
          <h2 className="font-display text-display-s">Planos mensais.</h2>
          <p className="rotulo">Todas as aulas em grupo têm 3 horas</p>
        </FadeIn>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {planos.monthly.map((plan, i) => (
            <FadeIn key={plan.title} delay={i * 0.08} className="h-full">
              <PriceCard plan={plan} index={i} destaque={i === destaque} />
            </FadeIn>
          ))}
        </div>
        {/* aviso das parcerias, logo abaixo dos preços */}
        <FadeIn className="mt-10 md:mt-12">
          <Link href="/parcerias" className="group inline-block text-lead font-bold">
            {parcerias.avisoPlanos.pergunta}{" "}
            <span className="bg-amarelo px-1.5 [box-decoration-break:clone] [-webkit-box-decoration-break:clone] group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
              {parcerias.avisoPlanos.link} <span aria-hidden>→</span>
            </span>
          </Link>
        </FadeIn>
      </section>

      <Bloco cor="rosa">
        <div className="container-page py-24 md:py-32">
          <Serie className="mb-14 max-w-xl md:mb-20" />
          <FadeIn className="mb-10 border-b-2 border-vinho pb-6">
            <h2 className="font-display text-display-s">Mais formas de estar no estúdio.</h2>
          </FadeIn>
          <div className="grid gap-6 md:grid-cols-3">
            {planos.more.map((plan, i) => (
              <FadeIn key={plan.title} delay={i * 0.08} className="h-full">
                <PriceCard plan={plan} index={i + planos.monthly.length} />
              </FadeIn>
            ))}
          </div>
        </div>
      </Bloco>

      <section className="container-page grid gap-12 py-24 md:grid-cols-12 md:gap-16 md:py-32">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <FadeIn>
              <Rotulo numero={1}>Como funciona</Rotulo>
            </FadeIn>
            <Titulo serif={ponto(planos.terms.title)} className="mt-6" />
            <Recorte nome="corrida" tipo="adesivo" decorativo descola giro={-6} sizes="180px" className="mt-10 hidden w-40 md:block" />
          </div>
        </div>
        <FadeIn delay={0.15} className="md:col-span-6 md:col-start-7">
          <Paragraphs items={planos.terms.body} className="text-corpo" />
        </FadeIn>
      </section>

      <CtaBand cor="lima" eyebrow="Dúvidas?" title="Fale com a gente e encontre o plano certo para você." peca="maos-para-cima" />
    </>
  );
}
