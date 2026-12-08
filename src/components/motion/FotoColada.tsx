"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { CSSProperties } from "react";
import { Fita } from "../ui/Fita";
import { COLA } from "./ease";

type Props = {
  src: string;
  alt: string;
  /** posição no layout (grid, largura) */
  className?: string;
  /** proporção do quadro da foto */
  aspect?: string;
  sizes?: string;
  priority?: boolean;
  position?: string;
  /** rotação-base do papel colado */
  giro?: number;
  /** onde a fita azul prende a foto */
  fita?: "esquerda" | "direita" | "ambas" | false;
  /** moldura creme em volta (fotos reais de pessoas e da fachada) */
  moldura?: boolean;
  delay?: number;
};

const fitaPos = {
  esquerda: "-left-6 -top-4 w-28 md:w-36",
  direita: "-right-6 -top-4 w-28 md:w-36",
};

/**
 * Foto "colada" no papel: entra com leve giro e assenta com overshoot; a fita estica sobre
 * o canto logo depois. Substitui a revelação em clip-path + zoom + parallax do site antigo.
 */
export function FotoColada({
  src,
  alt,
  className = "",
  aspect = "aspect-[3/4]",
  sizes = "100vw",
  priority = false,
  position = "center",
  giro = -1.5,
  fita = "esquerda",
  moldura = false,
  delay = 0,
}: Props) {

  const fitas = fita && (
    <>
      {(fita === "esquerda" || fita === "ambas") && (
        <Fita className={fitaPos.esquerda} giro={-14} delay={delay + 0.3} immediate={priority} />
      )}
      {(fita === "direita" || fita === "ambas") && (
        <Fita className={fitaPos.direita} giro={12} delay={delay + 0.38} immediate={priority} />
      )}
    </>
  );

  const frame = (
    <div className={`relative overflow-hidden bg-vinho/10 ${aspect}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={85} className="object-cover" style={{ objectPosition: position }} />
    </div>
  );
  const papel = `relative shadow-[var(--shadow-recorte)] ${moldura ? "bg-creme p-2.5 md:p-3.5" : ""} ${className}`;

  // Acima da dobra: entrada em CSS, que pinta antes da hidratação
  if (priority) {
    return (
      <div className={`cola-in ${papel}`} style={{ rotate: `${giro}deg`, "--d": `${delay}s` } as CSSProperties}>
        {frame}
        {fitas}
      </div>
    );
  }

  return (
    <motion.div
      className={papel}
      style={{ rotate: giro }}
      initial={{ opacity: 0, scale: 0.96, rotate: giro - 2.5 }}
      whileInView={{ opacity: 1, scale: 1, rotate: giro }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.5, ease: COLA, delay }}
    >
      {frame}
      {fitas}
    </motion.div>
  );
}
