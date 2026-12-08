"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { CSSProperties } from "react";
import { pecas, type Peca } from "@/content/brand";
import { COLA } from "../motion/ease";

type Props = {
  nome: Peca;
  /** recorte ao natural ou adesivo em retícula com borda de tesoura */
  tipo?: "recorte" | "adesivo";
  /** largura/posição pelo container: ex. "w-40 md:w-64" */
  className?: string;
  /** rotação-base em graus */
  giro?: number;
  sizes?: string;
  /** acima da dobra: entra em CSS na primeira pintura (e espera a intro) */
  immediate?: boolean;
  priority?: boolean;
  delay?: number;
  /** levanta do papel no hover */
  descola?: boolean;
  /** decorativo (alt vazio) quando o texto ao lado já diz tudo */
  decorativo?: boolean;
};

/**
 * Recorte/adesivo da marca. Entra "colando": cai um pouco maior e girado e assenta no papel
 * com um pequeno overshoot; a sombra dura de papel fica por baixo.
 */
export function Recorte({
  nome,
  tipo = "recorte",
  className = "",
  giro = 0,
  sizes = "(min-width: 768px) 25vw, 50vw",
  immediate = false,
  priority = false,
  delay = 0,
  descola = false,
  decorativo = false,
}: Props) {
  const p = pecas[nome];
  const img = p[tipo];
  const imgEl = (
    <Image
      src={img.src}
      alt={decorativo ? "" : p.alt}
      width={img.w}
      height={img.h}
      sizes={sizes}
      priority={priority}
      className={`h-auto w-full sombra-recorte ${descola ? "descola" : ""}`}
    />
  );

  if (immediate) {
    return (
      <div className={`cola-in ${className}`} style={{ rotate: `${giro}deg`, "--d": `${delay}s` } as CSSProperties}>
        {imgEl}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      style={{ rotate: giro }}
      initial={{ opacity: 0, scale: 1.12, rotate: giro + 6 }}
      whileInView={{ opacity: 1, scale: 1, rotate: giro }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.5, ease: COLA, delay }}
    >
      {imgEl}
    </motion.div>
  );
}
