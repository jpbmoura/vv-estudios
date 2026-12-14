import Image from "next/image";
import type { Parceiro } from "@/content/parcerias";

/**
 * Marca de um parceiro. Enquanto não houver logo oficial, o nome vira o logotipo:
 * Abril numa etiqueta creme com borda vinho, levemente torta como papel colado.
 */
export function ParceiroMarca({
  parceiro,
  indice = 0,
  tamanho = "m",
  className = "",
}: {
  parceiro: Parceiro;
  /** alterna o giro entre os parceiros */
  indice?: number;
  tamanho?: "p" | "m";
  className?: string;
}) {
  const giro = indice % 2 ? "rotate-[1.5deg]" : "-rotate-[1.5deg]";

  if (parceiro.logo) {
    return (
      <Image
        src={parceiro.logo.src}
        alt={parceiro.nome}
        width={parceiro.logo.w}
        height={parceiro.logo.h}
        sizes="200px"
        // todos na mesma tinta vinho, para a fileira ficar uniforme
        className={`h-auto w-auto ${tamanho === "p" ? "max-h-8" : "max-h-12"} ${className}`}
        style={{ filter: "brightness(0) saturate(100%) invert(9%) sepia(24%) saturate(2817%) hue-rotate(286deg) brightness(92%)" }}
      />
    );
  }

  return (
    <span
      className={`inline-block border-2 border-vinho bg-creme font-display leading-none text-vinho ${giro} ${
        tamanho === "p" ? "px-3 py-1.5 text-lg text-balance [overflow-wrap:anywhere]" : "px-4 py-2 text-2xl text-balance md:text-3xl"
      } ${className}`}
    >
      {parceiro.nome}
    </span>
  );
}
