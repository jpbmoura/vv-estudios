"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { pecas, type Peca } from "@/content/brand";

/**
 * A piada da "série de dez": o mesmo recorte repetido em fila, entrando quadro a quadro
 * como stop-motion (sem interpolação: cada cópia aparece de uma vez, no compasso).
 */
export function Serie({ nome = "halter", vezes = 10, className = "" }: { nome?: Peca; vezes?: number; className?: string }) {
  const reduce = useReducedMotion();
  const img = pecas[nome].adesivo;
  return (
    <motion.div
      aria-hidden
      className={`flex items-end ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ staggerChildren: reduce ? 0 : 0.09 }}
    >
      {Array.from({ length: vezes }, (_, i) => (
        <motion.span
          key={i}
          className="-ml-[9%] block w-[18%] shrink-0 first:ml-0"
          style={{ zIndex: i }}
          variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0 } } }}
        >
          <Image src={img.src} alt="" width={img.w} height={img.h} sizes="120px" className="h-auto w-full sombra-recorte" />
        </motion.span>
      ))}
    </motion.div>
  );
}
