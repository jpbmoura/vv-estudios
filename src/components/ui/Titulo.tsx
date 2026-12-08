"use client";

import { motion, useReducedMotion } from "motion/react";
import type { CSSProperties, ElementType } from "react";
import { COLA, EASE } from "../motion/ease";

type Size = "xl" | "l" | "m" | "s";

const sizes: Record<Size, string> = {
  xl: "text-display-xl",
  l: "text-display-l",
  m: "text-display-m",
  s: "text-display-s",
};

type Props = {
  /** 1ª voz, em Special Gothic Bold (opcional) */
  sans?: string;
  /** fecho em Abril Fatface; com ponto final quando a copy pede */
  serif?: string;
  as?: ElementType;
  size?: Size;
  className?: string;
  delay?: number;
  /** abertura da página: anima em CSS na primeira pintura (e espera a intro) */
  immediate?: boolean;
  /** a 1ª voz em linha própria (padrão) ou corrida com o fecho */
  quebra?: boolean;
};

const mask = "inline-block overflow-hidden pt-[0.08em] -mt-[0.08em] pb-[0.14em] -mb-[0.14em] align-bottom";

/**
 * Título em duas vozes (brandbook): "Monte a sua / caixa de ferramentas."
 * A 1ª voz sobe palavra a palavra de dentro de uma máscara; o fecho em Abril carimba no papel.
 */
export function Titulo({ sans, serif, as: Tag = "h2", size = "m", className = "", delay = 0, immediate = false, quebra = true }: Props) {
  const reduce = useReducedMotion();
  const label = [sans, serif].filter(Boolean).join(" ");
  const sansWords = sans ? sans.split(" ") : [];
  const serifWords = serif ? serif.split(" ") : [];
  const sansClass = `font-sans font-bold tracking-[-0.02em] ${quebra ? "block" : ""}`;
  const base = `font-display font-normal tracking-[-0.01em] ${sizes[size]} ${className}`;
  const step = 0.03;
  const serifStart = sansWords.length * step + (sans ? 0.12 : 0);

  if (immediate) {
    return (
      <Tag className={base} aria-label={label}>
        <span aria-hidden>
          {sans && (
            <span className={sansClass}>
              {sansWords.map((w, i) => (
                <span key={i} className={mask}>
                  <span className="word-in" style={{ "--d": `${delay + i * step}s` } as CSSProperties}>
                    {w}
                    {i < sansWords.length - 1 || !quebra ? " " : ""}
                  </span>
                </span>
              ))}
            </span>
          )}
          {serifWords.map((w, i) => (
            <span key={i} className="carimbo-in" style={{ "--d": `${delay + serifStart + i * step}s` } as CSSProperties}>
              {w}
              {i < serifWords.length - 1 ? " " : ""}
            </span>
          ))}
        </span>
      </Tag>
    );
  }

  const none = { duration: 0 };
  return (
    <Tag className={base} aria-label={label}>
      <motion.span
        aria-hidden
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={reduce ? none : { staggerChildren: step, delayChildren: delay }}
      >
        {sans && (
          <span className={sansClass}>
            {sansWords.map((w, i) => (
              <span key={i} className={mask}>
                <motion.span
                  className="inline-block"
                  variants={{
                    hidden: { y: "110%" },
                    show: { y: "0%", transition: reduce ? none : { duration: 0.5, ease: EASE } },
                  }}
                >
                  {w}
                  {i < sansWords.length - 1 || !quebra ? " " : ""}
                </motion.span>
              </span>
            ))}
          </span>
        )}
        {serifWords.map((w, i) => (
          <motion.span
            key={i}
            className="inline-block"
            variants={{
              hidden: { opacity: 0, scale: 1.08 },
              show: {
                opacity: 1,
                scale: 1,
                transition: reduce ? none : { duration: 0.45, ease: COLA, delay: sans ? 0.12 : 0 },
              },
            }}
          >
            {w}
            {i < serifWords.length - 1 ? " " : ""}
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  );
}
