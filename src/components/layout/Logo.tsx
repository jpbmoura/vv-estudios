import Link from "next/link";

export type LogoVariant = "escada" | "vertical" | "linha" | "monograma";
export type Tinta = "vinho" | "creme";

/** Proporções dos SVGs (viewBox) e larguras mínimas do DS */
const spec: Record<LogoVariant, { file: string; ratio: number; min: number }> = {
  escada: { file: "logo-escada", ratio: 434.7 / 213.4, min: 96 },
  vertical: { file: "logo-vertical", ratio: 414.79 / 155.4, min: 110 },
  linha: { file: "logo-uma-linha", ratio: 742.6 / 119, min: 140 },
  monograma: { file: "monograma", ratio: 129.8 / 70, min: 32 },
};

type MarkProps = {
  variant?: LogoVariant;
  tinta?: Tinta;
  /** largura em px; nunca abaixo do mínimo do DS */
  width: number;
  className?: string;
  alt?: string;
  priority?: boolean;
};

/**
 * O logotipo em vetor (letras em curvas, redesenhadas do brandbook). Nunca remontar com texto vivo.
 * Tinta vinho sobre creme, rosa, amarelo, lima e laranja; creme sobre vinho, azul e vermelho.
 */
export function LogoMark({ variant = "escada", tinta = "vinho", width, className = "", alt = "Vilela Vianna Estúdios", priority }: MarkProps) {
  const s = spec[variant];
  const w = Math.max(width, s.min);
  return (
    // SVG estático e leve: <img> direto, sem passar pelo otimizador de imagens
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/brand/logos/${s.file}-${tinta}.svg`}
      alt={alt}
      width={w}
      height={Math.round(w / s.ratio)}
      className={`block h-auto ${className}`}
      style={{ width: w }}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}

/** Logo com link para a home (cabeçalho, rodapé) */
export function Logo({ onClick, ...mark }: MarkProps & { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} aria-label="Vilela Vianna Estúdios, página inicial" className="block">
      <LogoMark {...mark} alt="" />
    </Link>
  );
}
