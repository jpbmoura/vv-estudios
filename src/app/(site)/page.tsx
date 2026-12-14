import Link from "next/link";
import { HomeHero } from "@/components/home/HomeHero";
import { UpcomingEvents } from "@/components/home/UpcomingEvents";
import { FadeIn } from "@/components/motion/FadeIn";
import { FotoColada } from "@/components/motion/FotoColada";
import { ParceirosDestaque } from "@/components/parcerias/ParceirosDestaque";
import { Bloco } from "@/components/ui/Bloco";
import { Arrow, Button } from "@/components/ui/Button";
import { ContactList } from "@/components/ui/ContactList";
import { Recorte } from "@/components/ui/Recorte";
import { Rich } from "@/components/ui/Rich";
import { Rotulo } from "@/components/ui/Rotulo";
import { Titulo } from "@/components/ui/Titulo";
import type { Peca } from "@/content/brand";
import { fotos } from "@/content/brand";
import { contato } from "@/content/contato";
import { home } from "@/content/home";
import { whatsappLink } from "@/content/site";
import { blocoClasses, corDaRota } from "@/content/theme";

// Estática, mas refeita a cada 10 min (e na hora, quando o /adm altera a agenda) por causa dos próximos eventos
export const revalidate = 600;

/** A "caixa de ferramentas" do ator, em adesivos */
const ferramentas: { nome: Peca; giro: number }[] = [
  { nome: "microfone", giro: -8 },
  { nome: "sapatilha", giro: 6 },
  { nome: "sapateado", giro: -4 },
  { nome: "batuta", giro: 10 },
  { nome: "claquete", giro: -6 },
  { nome: "halter", giro: 5 },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* Apresentação */}
      <section className="container-page relative pt-36 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-4xl">
          <FadeIn y={10}>
            <Rotulo numero={1}>Um novo espaço</Rotulo>
          </FadeIn>
          <Titulo
            sans={home.intro.title.sans}
            serif={home.intro.title.serif}
            className="mt-6"
          />
          <FadeIn delay={0.25}>
            <p className="mt-8 max-w-2xl text-lead">{home.intro.body}</p>
          </FadeIn>
        </div>
        <Recorte
          nome="mao-munhequeira"
          tipo="adesivo"
          decorativo
          descola
          giro={12}
          delay={0.2}
          sizes="180px"
          className="absolute right-[6%] bottom-10 hidden w-36 lg:block xl:w-44"
        />
      </section>

      {/* Escola + produtora */}
      <Bloco cor="amarelo">
        <div className="container-page grid items-center gap-14 py-24 md:grid-cols-12 md:gap-16 md:py-32">
          <FotoColada
            src={fotos["sapateado-madeira"].src}
            alt={fotos["sapateado-madeira"].alt}
            sizes="(min-width: 768px) 40vw, 100vw"
            giro={-2}
            fita="direita"
            className="mx-auto w-full max-w-md md:col-span-5"
          />
          <div className="md:col-span-6 md:col-start-7">
            <FadeIn>
              <Rotulo numero={2}>{home.about.eyebrow}</Rotulo>
            </FadeIn>
            <FadeIn delay={0.15}>
              <p className="mt-6 font-sans text-[clamp(1.4rem,1.15rem+1vw,2rem)] leading-snug font-bold">
                <Rich text={home.about.body} />
              </p>
            </FadeIn>
            <FadeIn delay={0.3} className="mt-10 flex flex-wrap gap-4">
              <Button href="/escola">Conheça a escola</Button>
              <Button href="/produtora" variant="outline">
                Conheça a produtora
              </Button>
            </FadeIn>
          </div>
        </div>
      </Bloco>

      {/* O instrumento do ator */}
      <section className="container-page grid gap-14 py-24 md:grid-cols-12 md:gap-16 md:py-32">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <FadeIn>
              <Rotulo numero={3}>{home.instrument.eyebrow}</Rotulo>
            </FadeIn>
            <Titulo size="s" serif={home.instrument.lead} className="mt-6" />
            <FadeIn delay={0.2}>
              <p className="mt-8 text-corpo font-bold">
                {home.instrument.listIntro}
              </p>
            </FadeIn>
            <ul aria-hidden className="mt-10 hidden grid-cols-3 gap-4 md:grid">
              {ferramentas.map((f, i) => (
                <li key={f.nome}>
                  <Recorte
                    nome={f.nome}
                    tipo="adesivo"
                    decorativo
                    descola
                    giro={f.giro}
                    delay={i * 0.06}
                    sizes="120px"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ol className="md:col-span-6 md:col-start-7">
          {home.instrument.items.map((item, i) => (
            <FadeIn
              as="li"
              key={item}
              delay={0.03 * i}
              y={10}
              className="flex items-baseline gap-5 border-b-2 border-vinho py-5 first:border-t-2"
            >
              <span className="w-9 shrink-0 font-display text-xl leading-none">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-corpo md:text-xl">
                <Rich text={item} />
              </span>
            </FadeIn>
          ))}
        </ol>
      </section>

      <UpcomingEvents />

      {/* Caminhos */}
      <Bloco cor="vinho">
        <div className="container-page py-24 md:py-32">
          <FadeIn>
            <Rotulo numero={4} className="text-amarelo">
              Caminhos
            </Rotulo>
          </FadeIn>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {home.pillars.map((p, i) => {
              // cada card leva a cor-assinatura da página para onde aponta
              const cor = corDaRota(p.href);
              // texto pequeno não vai direto sobre azul/vermelho: entra numa tarja creme
              const tarja =
                cor === "azul" || cor === "vermelho"
                  ? "bg-creme text-vinho"
                  : "";
              return (
                <FadeIn key={p.href} delay={i * 0.1}>
                  <Link
                    href={p.href}
                    className={`descola group relative flex h-full min-h-[26rem] flex-col overflow-hidden p-7 shadow-[6px_8px_0_rgb(0_0_0/0.35)] md:p-8 ${blocoClasses[cor]}`}
                    style={
                      {
                        "--descola-giro": i % 2 ? "1.2deg" : "-1.2deg",
                      } as React.CSSProperties
                    }
                  >
                    <span aria-hidden className="papel" />
                    <span className="relative font-display text-xl leading-none">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 className="relative mt-4 font-display text-display-s">
                      {p.label}.
                    </h2>
                    <p
                      className={`relative z-10 mt-3 max-w-[18ch] text-corpo sm:max-w-[24ch] ${tarja && `${tarja} self-start px-3 py-2`}`}
                    >
                      {p.text}
                    </p>
                    <span
                      className={`rotulo relative z-10 mt-6 inline-flex items-center gap-2 self-start ${tarja && `${tarja} px-2.5 py-1.5`}`}
                    >
                      Saiba mais <Arrow />
                    </span>
                    <Recorte
                      nome={p.peca}
                      decorativo
                      giro={i % 2 ? 8 : -8}
                      delay={0.15 + i * 0.1}
                      sizes="200px"
                      className="pointer-events-none absolute -right-6 -bottom-8 w-32 sm:w-40 md:w-44"
                    />
                  </Link>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </Bloco>

      <ParceirosDestaque />

      {/* Visite */}
      <section className="container-page grid gap-14 py-24 md:grid-cols-12 md:gap-16 md:py-32">
        <div className="flex flex-col justify-center md:col-span-6">
          <FadeIn>
            <Rotulo numero={5}>Contato</Rotulo>
          </FadeIn>
          <Titulo serif="Venha nos conhecer." className="mt-6" />
          <FadeIn delay={0.2} className="mt-10">
            <ContactList />
          </FadeIn>
          <FadeIn delay={0.3} className="mt-10">
            <Button
              href={whatsappLink(
                "Olá! Gostaria de agendar uma aula no Vilela Vianna Estúdios.",
              )}
            >
              Agende sua aula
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
    </>
  );
}
