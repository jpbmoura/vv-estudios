"use client";

import { motion } from "motion/react";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Parceiro } from "@/content/parcerias";
import { COLA } from "../motion/ease";
import { ParceiroMarca } from "./ParceiroMarca";

/** Adesivo de desconto da home: cola no papel ao entrar (um por vez) e descola no hover. */
export function ParceiroAdesivo({ parceiro, indice }: { parceiro: Parceiro; indice: number }) {
  const giro = indice % 2 ? 1.5 : -1.5;
  return (
    <motion.div
      className="h-full"
      style={{ rotate: giro }}
      initial={{ opacity: 0, scale: 1.25, rotate: giro + (indice % 2 ? -8 : 8) }}
      whileInView={{ opacity: 1, scale: 1, rotate: giro }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.55, ease: COLA, delay: 0.2 + indice * 0.12 }}
    >
      <Link
        href="/parcerias"
        className="descola relative flex h-full items-center justify-between gap-4 bg-creme p-5 text-vinho shadow-[var(--shadow-plano)]"
        style={{ "--descola-giro": `${-giro}deg` } as CSSProperties}
      >
        <span className="flex min-w-0 flex-col items-start gap-3">
          <ParceiroMarca parceiro={parceiro} indice={indice} tamanho="p" className="max-w-full whitespace-normal" />
          <span className="rotulo text-[0.7rem]">Para {parceiro.publico}</span>
        </span>
        <span
          className="selo-pulsa grid size-20 shrink-0 place-items-center rounded-full bg-amarelo text-center leading-none shadow-[var(--shadow-dura)] md:size-24"
          style={{ "--d": `${indice * 0.4}s`, "--selo-giro": indice % 2 ? "6deg" : "-6deg" } as CSSProperties}
        >
          <span>
            <span className="block font-display text-3xl md:text-4xl">{parceiro.desconto}%</span>
            <span className="rotulo text-[0.65rem]">off</span>
          </span>
        </span>
      </Link>
    </motion.div>
  );
}
