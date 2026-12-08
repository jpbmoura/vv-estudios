import type { Metadata } from "next";
import { FadeIn } from "@/components/motion/FadeIn";
import { FotoColada } from "@/components/motion/FotoColada";
import { Bloco } from "@/components/ui/Bloco";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Recorte } from "@/components/ui/Recorte";
import { Paragraphs, Rich } from "@/components/ui/Rich";
import { Rotulo } from "@/components/ui/Rotulo";
import { Titulo } from "@/components/ui/Titulo";
import { fotos } from "@/content/brand";
import { produtora } from "@/content/produtora";
import { whatsappLink } from "@/content/site";
import { ponto } from "@/lib/texto";

export const metadata: Metadata = {
  title: produtora.title,
  description: produtora.intro[0],
};

export default function ProdutoraPage() {
  const [first, ...rest] = produtora.intro;

  return (
    <>
      <PageHero cor="vermelho" rotulo="Produção teatral" title={ponto(produtora.title)} peca="chapeu-coco" pecaGiro={4}>
        <p>{first}</p>
      </PageHero>

      <section className="container-page grid items-start gap-14 pt-36 pb-24 md:grid-cols-12 md:gap-16 md:pt-44 md:pb-32">
        <FotoColada
          src={fotos.cortina.src}
          alt={fotos.cortina.alt}
          sizes="(min-width: 768px) 35vw, 100vw"
          giro={-2}
          fita="ambas"
          className="mx-auto w-full max-w-sm md:col-span-5"
        />
        {/* Abertura em lead + marca-texto; o adesivo fica na margem, fora do texto */}
        <div className="relative md:col-span-6 md:col-start-7 md:pt-16">
          <Recorte
            nome="reverencia"
            tipo="adesivo"
            decorativo
            descola
            giro={8}
            sizes="140px"
            className="mr-2 mb-4 ml-auto w-16 md:absolute md:-top-10 md:-right-4 md:mr-0 md:mb-0 md:w-32"
          />
          <FadeIn>
            <p className="max-w-[34ch] text-lead font-bold">
              <Rich text={rest[0]} />
            </p>
          </FadeIn>
          <FadeIn delay={0.15} className="mt-8 border-l-2 border-vinho pl-6 md:mt-10">
            <Paragraphs items={rest.slice(1)} className="text-corpo" />
          </FadeIn>
        </div>
      </section>

      {/* Sua marca no teatro */}
      <Bloco cor="laranja">
        <div className="container-page grid items-center gap-14 py-24 md:grid-cols-12 md:gap-16 md:py-32">
          <div className="order-2 md:order-1 md:col-span-6">
            <FadeIn>
              <Rotulo numero={1}>Patrocínio e parcerias</Rotulo>
            </FadeIn>
            <Titulo serif={ponto(produtora.brand.title)} className="mt-6" />
            <FadeIn delay={0.2} className="mt-8">
              <Paragraphs items={produtora.brand.body} className="text-corpo" />
            </FadeIn>
            <FadeIn delay={0.3} className="mt-10">
              <Button href={whatsappLink("Olá! Tenho interesse em uma parceria com o Vilela Vianna Estúdios.")}>{produtora.brand.cta}</Button>
            </FadeIn>
          </div>
          <FotoColada
            src={fotos["chapeu-vermelho"].src}
            alt={fotos["chapeu-vermelho"].alt}
            sizes="(min-width: 768px) 35vw, 100vw"
            giro={2}
            fita="esquerda"
            className="order-1 mx-auto w-full max-w-sm md:order-2 md:col-span-5 md:col-start-8"
          />
        </div>
      </Bloco>

      {/* Novos talentos */}
      <section className="container-page relative grid gap-12 py-24 md:grid-cols-12 md:py-32">
        <div className="md:col-span-6">
          <FadeIn>
            <Rotulo numero={2}>Novos talentos</Rotulo>
          </FadeIn>
          <Titulo size="s" serif={produtora.talents.title} className="mt-6" />
          <Recorte
            nome="claquete"
            tipo="adesivo"
            decorativo
            descola
            giro={-8}
            sizes="220px"
            className="mt-10 hidden w-52 md:block"
          />
        </div>
        <FadeIn delay={0.2} className="md:col-span-5 md:col-start-8">
          <Paragraphs items={produtora.talents.body} className="text-corpo" />
          <div className="mt-10">
            <Button href={whatsappLink("Olá! Gostaria de enviar meu portfólio para o Vilela Vianna Estúdios.")} variant="outline">
              {produtora.talents.cta}
            </Button>
          </div>
        </FadeIn>
      </section>

      <CtaBand cor="rosa" eyebrow="Na escola" title="Quer estar no palco? Comece pelas nossas aulas." peca="microfone-2" />
    </>
  );
}
