"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { CSSProperties } from "react";
import { fitas } from "@/content/brand";
import { CORTE } from "../motion/ease";

/**
 * Fita crepe azul que "cola" fotos, logo e tarjas. Estica da esquerda para a direita.
 * Posicione com className (absolute + top/left + largura).
 */
export function Fita({
  tipo = "curta",
  className = "",
  giro = -8,
  delay = 0,
  immediate = false,
}: {
  tipo?: keyof typeof fitas;
  className?: string;
  giro?: number;
  delay?: number;
  immediate?: boolean;
}) {
  const f = fitas[tipo];
  const img = <Image src={f.src} alt="" width={f.w} height={f.h} sizes="240px" className="h-auto w-full" />;
  const cls = `pointer-events-none absolute z-10 ${className}`;

  if (immediate) {
    return (
      <span aria-hidden className={cls} style={{ rotate: `${giro}deg` } as CSSProperties}>
        <span className="fita-in block" style={{ "--d": `${delay}s` } as CSSProperties}>
          {img}
        </span>
      </span>
    );
  }

  return (
    <span aria-hidden className={cls} style={{ rotate: `${giro}deg` }}>
      <motion.span
        className="block origin-left"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.35, ease: CORTE, delay }}
      >
        {img}
      </motion.span>
    </span>
  );
}
