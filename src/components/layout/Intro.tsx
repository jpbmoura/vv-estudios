"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { fitas } from "@/content/brand";
import { LogoMark } from "./Logo";

export const INTRO_KEY = "vv-intro-seen";

/**
 * Roda no <head> antes da pintura: se a intro já foi vista nesta sessão
 * (ou o usuário prefere menos movimento), marca o <html> e o CSS esconde a intro.
 * Senão, marca `data-intro-voo`: o logo do header fica escondido esperando o logo da intro pousar.
 */
export const introScript = `try{var d=document.documentElement;if(sessionStorage.getItem('${INTRO_KEY}')==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches)d.dataset.intro='seen';else d.dataset.introVoo='1'}catch(e){}`;

/** Atraso extra para animações de entrada enquanto a intro ainda está na tela. */
export function introDelay() {
  if (typeof document === "undefined") return 0;
  return document.documentElement.dataset.intro === "seen" ? 0 : 1.5;
}

/** Quando o voo começa, contado da primeira pintura (onde começam as animações CSS da intro). */
const VOO_INICIO = 1400;
const VOO_DURACAO = 700;

/**
 * Abertura na primeira visita da sessão, recriando a capa do brandbook: no papel rosa, a
 * etiqueta do logo bate e a fita azul estica por cima, colando-a. A fita descola, o papel rosa
 * é cortado e o logo voa para o canto do header, pousando exatamente no lugar do logo de verdade.
 * Fita, carimbo e corte são CSS (globals.css); o voo é JS porque precisa medir o destino.
 */
export function Intro() {
  const [show, setShow] = useState(true);
  const etiquetaRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {}
    const root = document.documentElement;
    const pousou = () => delete root.dataset.introVoo;

    if (root.dataset.intro === "seen") {
      // O CSS já esconde a intro; aqui só sai do DOM
      pousou();
      const sai = setTimeout(() => setShow(false), 0);
      return () => clearTimeout(sai);
    }

    let voo: Animation | undefined;
    // Alinha com o relógio das animações CSS, que começam na primeira pintura
    const fcp = performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0;
    const espera = Math.max(0, fcp + VOO_INICIO - performance.now());

    const decola = setTimeout(() => {
      const etiqueta = etiquetaRef.current;
      const logo = logoRef.current;
      const alvo = document.querySelector<HTMLElement>("[data-logo-alvo]");
      const destino = alvo?.getBoundingClientRect();
      // Sem destino visível (header recolhido ou página aberta no meio): a etiqueta só some
      const visivel = destino && destino.width > 0 && destino.bottom > 0 && alvo && getComputedStyle(alvo.parentElement!).opacity !== "0";

      if (!etiqueta || !logo || !destino || !visivel) {
        pousou();
        voo = etiqueta?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
      } else {
        const origem = logo.getBoundingClientRect();
        const dx = destino.left + destino.width / 2 - (origem.left + origem.width / 2);
        const dy = destino.top + destino.height / 2 - (origem.top + origem.height / 2);
        const escala = destino.width / logo.offsetWidth;
        voo = etiqueta.animate(
          [
            { transform: "translate(0, 0) scale(1)", rotate: "-2deg", backgroundColor: "var(--color-creme)", boxShadow: "var(--shadow-recorte)" },
            { backgroundColor: "transparent", boxShadow: "none", offset: 0.35 },
            { transform: `translate(${dx}px, ${dy}px) scale(${escala})`, rotate: "0deg", backgroundColor: "transparent", boxShadow: "none" },
          ],
          { duration: VOO_DURACAO, easing: "cubic-bezier(0.76, 0, 0.24, 1)", fill: "forwards" },
        );
      }
      voo?.finished
        .then(() => {
          pousou();
          setShow(false);
        })
        .catch(() => {});
    }, espera);

    // Rede de segurança: nada da intro passa de 3,6s
    const reserva = setTimeout(() => {
      pousou();
      setShow(false);
    }, 3600);
    // Só depois que as entradas do hero terminaram: trocar o atraso no meio faria elas pularem
    const seen = setTimeout(() => (root.dataset.intro = "seen"), 3800);

    return () => {
      clearTimeout(decola);
      clearTimeout(reserva);
      clearTimeout(seen);
      voo?.cancel();
    };
  }, []);

  if (!show) return null;

  const fita = fitas.curta;
  return (
    <div aria-hidden className="intro pointer-events-none fixed inset-0 z-[70] flex items-center justify-center">
      <div className="intro-fundo absolute inset-0 bg-rosa">
        <span className="papel" />
      </div>
      <div className="relative">
        <div ref={etiquetaRef} className="intro-logo relative -rotate-2 bg-creme px-4 py-3 shadow-[var(--shadow-recorte)] md:px-6 md:py-4">
          <div ref={logoRef}>
            <LogoMark variant="vertical" width={220} priority alt="" className="w-44! md:w-56!" />
          </div>
        </div>
        {/* a fita vem por cima e cola a etiqueta no papel; descola antes do voo */}
        <span className="intro-fita absolute -top-10 left-1/2 w-[58%] -translate-x-1/2 -rotate-[4deg] md:-top-12">
          <Image src={fita.src} alt="" width={fita.w} height={fita.h} priority sizes="200px" className="intro-fita-img h-auto w-full" />
        </span>
      </div>
    </div>
  );
}
