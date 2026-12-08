import type { CSSProperties, ReactNode } from "react";

/**
 * Tarja amarela de destaque ("Para adolescentes e adultos, a partir dos 14 anos.").
 * `etiqueta`: caixa creme atrás do texto, como as palavras coladas sobre a foto da capa;
 * com `immediate`, a caixa varre antes do texto aparecer.
 */
export function Destaque({
  children,
  etiqueta = false,
  immediate = false,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  etiqueta?: boolean;
  immediate?: boolean;
  delay?: number;
  className?: string;
}) {
  const cor = etiqueta ? "bg-creme text-vinho" : "bg-amarelo text-vinho";
  return (
    <span
      className={`inline px-2 py-1 font-bold [box-decoration-break:clone] [-webkit-box-decoration-break:clone] ${cor} ${
        immediate ? "etiqueta-in" : ""
      } ${className}`}
      style={immediate ? ({ "--d": `${delay}s` } as CSSProperties) : undefined}
    >
      {children}
    </span>
  );
}

/** Número de página/seção em tarja amarela, como no rodapé das páginas do brandbook ("02"). */
export function Numero({ n, className = "" }: { n: number; className?: string }) {
  return (
    <span aria-hidden className={`inline-block bg-amarelo py-1.5 pr-10 pl-2.5 font-display text-xl leading-none text-vinho ${className}`}>
      {String(n).padStart(2, "0")}
    </span>
  );
}
