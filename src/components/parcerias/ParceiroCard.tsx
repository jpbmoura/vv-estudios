"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import {
  mensagemBeneficio,
  parcerias,
  type Parceiro,
} from "@/content/parcerias";
import { whatsappLink } from "@/content/site";
import { blocoClasses, type Cor } from "@/content/theme";
import { COLA } from "../motion/ease";
import { ParceiroMarca } from "./ParceiroMarca";

const cores: Cor[] = ["amarelo", "lima", "rosa", "laranja"];

/** Card de benefício: o desconto é o herói. Cola ao entrar e descola no hover, como os adesivos. */
export function ParceiroCard({
  parceiro,
  indice,
}: {
  parceiro: Parceiro;
  indice: number;
}) {
  const giro = indice % 2 ? 1 : -1;
  return (
    <motion.article
      className="h-full"
      style={{ rotate: giro }}
      initial={{ opacity: 0, scale: 1.06, rotate: giro + 4 }}
      whileInView={{ opacity: 1, scale: 1, rotate: giro }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.5, ease: COLA, delay: indice * 0.08 }}
    >
      <div
        className={`descola relative flex h-full flex-col p-7 shadow-[var(--shadow-plano)] md:p-8 ${blocoClasses[cores[indice % cores.length]]}`}
      >
        <span aria-hidden className="papel" />
        <div className="relative flex h-full flex-col">
          <h3>
            <ParceiroMarca parceiro={parceiro} indice={indice} />
          </h3>
          <p className="rotulo mt-6">
            Benefício exclusivo para {parceiro.publico}
            {parceiro.familiares && " e familiares"}
          </p>
          <p className="mt-4">
            <span className="block font-display text-display-xl leading-[0.85]">
              {parceiro.desconto}%
            </span>
            <span className="mt-2 block text-lead font-bold">de desconto</span>
          </p>
          <p className="mt-4 text-legenda">
            {parcerias.nota}
            {parceiro.observacao && <> {parceiro.observacao}</>}
          </p>
          <div className="mt-auto pt-8">
            <Button
              href={whatsappLink(mensagemBeneficio(parceiro))}
              variant="text"
            >
              Usar meu benefício
              <span className="sr-only">: {parceiro.nome}</span>
            </Button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
