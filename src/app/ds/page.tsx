import type { Metadata } from "next";
import Image from "next/image";
import { LogoMark, type LogoVariant } from "@/components/layout/Logo";
import { FotoColada } from "@/components/motion/FotoColada";
import { Bloco } from "@/components/ui/Bloco";
import { buttonClass } from "@/components/ui/Button";
import { Destaque, Numero } from "@/components/ui/Destaque";
import { Fita } from "@/components/ui/Fita";
import { PriceCard } from "@/components/ui/PriceCard";
import { Recorte } from "@/components/ui/Recorte";
import { Rotulo } from "@/components/ui/Rotulo";
import { Serie } from "@/components/ui/Serie";
import { Titulo } from "@/components/ui/Titulo";
import { fotos, pecas, type Foto, type Peca } from "@/content/brand";
import { planos } from "@/content/planos";
import { blocoClasses, type Cor } from "@/content/theme";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Replay } from "./Replay";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

const cores: { cor: Cor; hex: string; papel: string; vinho: string; creme: string }[] = [
  { cor: "rosa", hex: "#FF8AE6", papel: "Cor-assinatura: capa, hero, menu", vinho: "8,5 ✓", creme: "1,6 ✗" },
  { cor: "creme", hex: "#E4DED3", papel: "Papel neutro, fundo padrão", vinho: "13,3 ✓", creme: "—" },
  { cor: "vinho", hex: "#2B0D21", papel: "Tinta: texto, logo, rodapé", vinho: "—", creme: "13,3 ✓" },
  { cor: "vermelho", hex: "#E53B2E", papel: "Bloco", vinho: "4,2 só 24px+", creme: "3,1 só 24px+" },
  { cor: "laranja", hex: "#F2852F", papel: "Bloco", vinho: "6,9 ✓", creme: "1,9 ✗" },
  { cor: "amarelo", hex: "#FFDF00", papel: "Bloco + tarja de destaque", vinho: "13,4 ✓", creme: "1,0 ✗" },
  { cor: "lima", hex: "#D6F03C", papel: "Bloco (grade de horários)", vinho: "13,9 ✓", creme: "1,0 ✗" },
  { cor: "azul", hex: "#3A4AFF", papel: "Bloco + fita", vinho: "3,05 ✗", creme: "4,35 só 19px bold/24px+" },
];

const escala = [
  { nome: "display-xl", cls: "font-display text-display-xl", amostra: "19H." },
  { nome: "display-l", cls: "font-display text-display-l", amostra: "Recortes." },
  { nome: "display-m", cls: "font-display text-display-m", amostra: "Uma academia de atores." },
  { nome: "display-s", cls: "font-display text-display-s", amostra: "Do texto à câmera." },
  { nome: "dia", cls: "font-display text-dia uppercase", amostra: "Seg Ter Qua" },
  { nome: "lead", cls: "text-lead", amostra: "Uma academia de atores. Um novo espaço para conexões." },
  { nome: "corpo", cls: "text-corpo", amostra: "A proposta é manter corpo, voz e imaginação em constante treinamento." },
  { nome: "corpo-forte", cls: "text-corpo font-bold", amostra: "Não existe uma técnica única para todo ator ou personagem." },
  { nome: "legenda", cls: "text-legenda font-medium", amostra: "Planos mensais sem renovação automática." },
  { nome: "rotulo", cls: "rotulo", amostra: "01 / Quem somos" },
];

const logos: { v: LogoVariant; w: number }[] = [
  { v: "escada", w: 220 },
  { v: "vertical", w: 220 },
  { v: "linha", w: 300 },
  { v: "monograma", w: 90 },
];

function Secao({ n, titulo, children }: { n: number; titulo: string; children: React.ReactNode }) {
  return (
    <section className="border-t-2 border-vinho py-16 md:py-20">
      <Rotulo numero={n}>{titulo}</Rotulo>
      <div className="mt-10">{children}</div>
    </section>
  );
}

export default function DesignSystemPage() {
  return (
    <MotionProvider>
    <div className="pb-24">
      <Bloco cor="rosa" className="py-16 md:py-24">
        <div className="container-page">
          <LogoMark variant="escada" width={200} />
          <Titulo as="h1" size="l" sans="Design system" serif="Vilela Vianna." className="mt-10" />
          <p className="mt-6 max-w-2xl text-lead">
            Papel creme, tinta vinho, cor em blocos chapados e recortes colados. Tokens em <code>src/app/globals.css</code>, componentes em{" "}
            <code>src/components/ui</code>, catálogo de imagens em <code>src/content/brand.ts</code>. Página interna, fora do sitemap.
          </p>
        </div>
      </Bloco>

      <div className="container-page">
        <Secao n={1} titulo="Cores e contraste">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cores.map((c) => (
              <div key={c.cor} className="border-2 border-vinho">
                <div className={`flex h-28 items-end p-3 ${blocoClasses[c.cor]}`}>
                  <span className="font-display text-display-s">{c.cor}</span>
                </div>
                <dl className="space-y-1 bg-creme p-3 text-legenda">
                  <div className="flex justify-between gap-2"><dt className="font-bold">{c.hex}</dt><dd><code>bg-{c.cor}</code></dd></div>
                  <div>{c.papel}</div>
                  <div className="flex justify-between gap-2"><dt>texto vinho</dt><dd className="font-bold">{c.vinho}</dd></div>
                  <div className="flex justify-between gap-2"><dt>texto creme</dt><dd className="font-bold">{c.creme}</dd></div>
                </dl>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-corpo">
            Semânticos: <code>fundo</code>, <code>texto</code>, <code>texto-suave</code>, <code>linha</code>, <code>acao</code>, <code>texto-acao</code>,{" "}
            <code>destaque</code>, <code>foco</code>, <code>erro</code>. Em azul e vermelho, texto corrido vai numa etiqueta creme e rótulos numa tarja.
            Blocos de cor nunca se repetem lado a lado.
          </p>
        </Secao>

        <Secao n={2} titulo="Tipografia">
          <p className="mb-8 text-corpo">
            <strong>Abril Fatface</strong> para títulos, números e preços (sempre com ponto final, nunca em parágrafo).{" "}
            <strong>Special Gothic</strong> 400/500/700 para texto, rótulos e botões. Sem itálico até o brandbook nomear a fonte (<code>--font-italic</code>{" "}
            reservado).
          </p>
          <ul className="divide-y divide-linha">
            {escala.map((e) => (
              <li key={e.nome} className="grid items-baseline gap-4 py-4 md:grid-cols-[10rem_1fr]">
                <code className="text-legenda">{e.nome}</code>
                <span className={e.cls}>{e.amostra}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Titulo sans="Monte a sua" serif="caixa de ferramentas." />
            <p className="mt-3 text-legenda">Título em duas vozes: <code>{`<Titulo sans="…" serif="…" />`}</code></p>
          </div>
        </Secao>

        <Secao n={3} titulo="Logo">
          <div className="grid gap-6 md:grid-cols-2">
            {logos.map((l) => (
              <div key={l.v} className="grid grid-cols-2">
                <div className="flex min-h-40 items-center justify-center bg-creme p-6 outline-2 -outline-offset-2 outline-linha">
                  <LogoMark variant={l.v} width={l.w} />
                </div>
                <div className="flex min-h-40 items-center justify-center bg-vinho p-6">
                  <LogoMark variant={l.v} tinta="creme" width={l.w} />
                </div>
                <p className="rotulo col-span-2 mt-2">{l.v}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-corpo">Tinta vinho sobre creme, rosa, amarelo, lima e laranja; creme sobre vinho, azul e vermelho. Mínimos: escada 96px, vertical 110px, uma linha 140px.</p>
        </Secao>

        <Secao n={4} titulo="Componentes">
          <div className="flex flex-wrap items-center gap-4">
            <span className={buttonClass("solid")}>Agende sua aula →</span>
            <span className={buttonClass("outline")}>Ver planos →</span>
            <span className={buttonClass("destaque")}>Destaque →</span>
            <span className={`${buttonClass("creme")} bg-creme`}>Creme →</span>
            <span className={buttonClass("text")}>Texto →</span>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Rotulo numero={1}>Quem somos</Rotulo>
            <Rotulo tarja="amarelo">Seg a sex · 19h</Rotulo>
            <Rotulo tarja="vinho">Painel</Rotulo>
            <Destaque>Para adolescentes e adultos, a partir dos 14 anos.</Destaque>
            <Numero n={2} />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {planos.monthly.map((p, i) => (
              <PriceCard key={p.title} plan={p} index={i} destaque={i === 2} />
            ))}
          </div>
        </Secao>

        <Secao n={5} titulo="Motion">
          <p className="mb-8 max-w-3xl text-corpo">
            Tudo é papel colado à mão: recortes <strong>colam</strong> (caem maiores e girados e assentam com overshoot, <code>--ease-cola</code>), fitas{" "}
            <strong>esticam</strong>, cortes são <strong>retos</strong> (<code>--ease-corte</code>), títulos sobem palavra a palavra e o fecho em Abril{" "}
            <strong>carimba</strong>. Repetição em stop-motion só na &ldquo;série de dez&rdquo;. Com <code>prefers-reduced-motion</code>, nada se move.
          </p>
          <Replay>
            <div className="grid items-end gap-10 md:grid-cols-3">
              <div>
                <Titulo size="s" sans="Instrumento" serif="afinado." />
                <p className="mt-2 text-legenda">Titulo (palavras + carimbo)</p>
              </div>
              <div className="relative mx-auto w-40 pt-6">
                <Recorte nome="halter" tipo="adesivo" giro={-6} sizes="160px" descola />
                <Fita className="-top-1 -left-6 w-28" />
                <p className="mt-4 text-legenda">Recorte (cola) + Fita (estica) · passe o mouse</p>
              </div>
              <div>
                <Serie vezes={8} />
                <p className="mt-4 text-legenda">Serie (stop-motion)</p>
              </div>
            </div>
          </Replay>
        </Secao>

        <Secao n={6} titulo="Recortes e adesivos">
          <p className="mb-8 text-corpo">Use pelo apelido: <code>{`<Recorte nome="david-chiclete" tipo="adesivo" />`}</code>. Um recorte grande por bloco, ou até seis adesivos.</p>
          <ul className="grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-5 lg:grid-cols-8">
            {(Object.keys(pecas) as Peca[]).map((nome) => (
              <li key={nome} className="text-center">
                <div className="grid grid-cols-2 items-end gap-1">
                  <Image src={pecas[nome].recorte.src} alt="" width={pecas[nome].recorte.w} height={pecas[nome].recorte.h} sizes="80px" className="h-auto w-full" />
                  <Image src={pecas[nome].adesivo.src} alt="" width={pecas[nome].adesivo.w} height={pecas[nome].adesivo.h} sizes="80px" className="h-auto w-full" />
                </div>
                <code className="mt-2 block text-[0.7rem] break-words">{nome}</code>
              </li>
            ))}
          </ul>
        </Secao>

        <Secao n={7} titulo="Fotos">
          <ul className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {(Object.keys(fotos) as Foto[]).map((nome, i) => (
              <li key={nome}>
                <FotoColada src={fotos[nome].src} alt={fotos[nome].alt} sizes="200px" giro={i % 2 ? 1.5 : -1.5} fita={false} />
                <code className="mt-3 block text-[0.7rem]">{nome}</code>
              </li>
            ))}
          </ul>
        </Secao>
      </div>
    </div>
    </MotionProvider>
  );
}
