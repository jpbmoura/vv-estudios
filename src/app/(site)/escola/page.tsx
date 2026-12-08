import type { Metadata } from "next";
import { ClassList } from "@/components/escola/ClassList";
import { Convidados } from "@/components/escola/Convidados";
import { WeeklyTimetable } from "@/components/escola/WeeklyTimetable";
import { FadeIn } from "@/components/motion/FadeIn";
import { FotoColada } from "@/components/motion/FotoColada";
import { Bloco } from "@/components/ui/Bloco";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Paragraphs, Rich } from "@/components/ui/Rich";
import { Recorte } from "@/components/ui/Recorte";
import { Rotulo } from "@/components/ui/Rotulo";
import { Titulo } from "@/components/ui/Titulo";
import { fotos } from "@/content/brand";
import { convidados } from "@/content/convidados";
import { escola } from "@/content/escola";
import { whatsappLink } from "@/content/site";
import { ponto } from "@/lib/texto";
import { getActiveClasses } from "@/lib/grade/queries";
import { buildTimetable } from "@/lib/grade/timetable";
import { getGradeEnabled } from "@/lib/settings";

export const metadata: Metadata = {
  title: escola.title,
  description: escola.intro[0],
};

/** Grade semanal; null quando está desligada, vazia ou fora do ar */
async function loadGrade() {
  if (!(await getGradeEnabled())) return null;
  try {
    const timetable = buildTimetable(await getActiveClasses());
    return timetable.blocks.length > 0 ? timetable : null;
  } catch (err) {
    console.error("[escola] erro ao carregar a grade", err);
    return null;
  }
}

export default async function EscolaPage() {
  const grade = await loadGrade();

  return (
    <>
      <PageHero cor="lima" rotulo="Formação de atores" title={ponto(escola.title)} peca="chute-polaina" pecaGiro={-6}>
        <p>
          <Rich text={escola.intro[0]} />
        </p>
      </PageHero>

      <section className="container-page grid items-center gap-14 pt-36 pb-20 md:grid-cols-12 md:gap-16 md:pt-44 md:pb-28">
        <div className="relative md:col-span-7">
          <FadeIn>
            <p className="font-sans text-[clamp(1.4rem,1.15rem+1vw,2rem)] leading-snug font-bold">
              <Rich text={escola.intro[1]} />
            </p>
          </FadeIn>
          {/* adesivo na margem: logo acima do texto no desktop, embaixo à direita no celular */}
          <Recorte
            nome="ponta-2"
            tipo="adesivo"
            decorativo
            descola
            giro={-10}
            sizes="120px"
            className="mt-6 mr-4 ml-auto w-12 md:absolute md:right-12 md:bottom-full md:mt-0 md:mr-0 md:mb-8 md:w-16"
          />
        </div>
        <FotoColada
          src={fotos["espelho-barra"].src}
          alt={fotos["espelho-barra"].alt}
          sizes="(min-width: 768px) 35vw, 100vw"
          giro={2}
          fita="esquerda"
          className="mx-auto w-full max-w-sm md:col-span-4 md:col-start-9"
        />
      </section>

      <section className="container-page pb-24 md:pb-32">
        <FadeIn>
          <Rotulo numero={1}>Sete caminhos</Rotulo>
        </FadeIn>
        <Titulo serif={ponto(escola.offerTitle)} className="mt-6 mb-12 max-w-3xl md:mb-16" />
        <ClassList items={escola.classes} />
        <p className="mt-6 border-t-2 border-vinho pt-6 text-legenda md:ml-[calc(33.333%+1.33rem)]">{escola.footnote}</p>
      </section>

      {grade && (
        <Bloco cor="lima" id="grade" className="scroll-mt-20">
          <div className="container-page py-24 md:py-32">
            <div className="grid items-end gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <FadeIn>
                  <Rotulo numero={2}>{escola.grade.eyebrow}</Rotulo>
                </FadeIn>
                <Titulo serif={ponto(escola.grade.title)} className="mt-6" />
              </div>
              {/* "Toda noite, às 19h." — o número gigante da página, como no brandbook */}
              <p className="font-display text-display-xl md:col-span-5 md:text-right" aria-hidden>
                19H.
              </p>
            </div>

            <FadeIn className="mt-12 md:mt-16">
              <WeeklyTimetable timetable={grade} />
            </FadeIn>
            <p className="mt-8 text-legenda font-bold">{escola.grade.note}</p>
          </div>
        </Bloco>
      )}

      {/* Convidados do mês (era a aba Nossos Convidados, até entrar a aba Parcerias) */}
      <section id="convidados" className="container-page scroll-mt-20 py-24 md:py-32">
        <div className="grid gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <FadeIn>
              <Rotulo numero={grade ? 3 : 2}>Convidados do mês</Rotulo>
            </FadeIn>
            <Titulo serif={ponto(convidados.title)} className="mt-6" />
            <FadeIn delay={0.1} className="mt-8">
              <p className="text-lead font-bold">{convidados.intro[0]}</p>
            </FadeIn>
          </div>
          <FadeIn delay={0.15} className="md:col-span-6 md:col-start-7 md:pt-24">
            <Paragraphs items={convidados.intro.slice(1)} className="text-corpo" />
          </FadeIn>
        </div>

        {convidados.guests.length === 0 && (
          <FadeIn className="relative mt-16 grid items-center gap-8 bg-amarelo p-8 shadow-[var(--shadow-plano)] md:mt-20 md:grid-cols-12 md:p-12">
            <span aria-hidden className="papel" />
            <div className="relative md:col-span-8">
              <Rotulo>Próximo encontro</Rotulo>
              <p className="mt-4 font-display text-display-m">Em breve.</p>
              <p className="mt-4 max-w-xl text-corpo">
                Estamos preparando o próximo convidado. Fale com a gente para saber das novidades em primeira mão.
              </p>
              <Button href={whatsappLink("Olá! Quero saber sobre os próximos encontros com convidados.")} className="mt-8">
                Quero ser avisado
              </Button>
            </div>
            <Recorte
              nome="chapeu-coco-2"
              tipo="adesivo"
              decorativo
              descola
              giro={6}
              sizes="200px"
              className="relative mx-auto w-32 md:col-span-3 md:col-start-10 md:w-44"
            />
          </FadeIn>
        )}
      </section>
      {convidados.guests.length > 0 && <Convidados guests={convidados.guests} />}

      <CtaBand title="Encontre a modalidade que combina com a sua rotina." peca="microfone" />
    </>
  );
}
