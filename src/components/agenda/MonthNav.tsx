import Link from "next/link";
import { formatMonthName, shiftMonth, type YearMonth } from "@/lib/agenda/dates";

type Props = {
  month: YearMonth;
  current: YearMonth;
  basePath: string;
  /** Último mês navegável (a agenda pública vai só até o próximo mês) */
  max?: YearMonth;
  /** Primeiro mês navegável */
  min?: YearMonth;
  /** Âncora da seção, para a página não pular ao topo (ex.: "grade") */
  hash?: string;
  /** Parâmetros mantidos ao trocar de mês (ex.: "visao=grade") */
  query?: string;
};

const linkClass = "rotulo group inline-flex items-center gap-2 py-1";

export function MonthNav({ month, current, basePath, max, min, hash, query }: Props) {
  const prev = shiftMonth(month, -1);
  const next = shiftMonth(month, 1);
  const hasPrev = !min || prev >= min;
  const hasNext = !max || next <= max;
  const anchor = hash ? `#${hash}` : "";
  const href = (ym: YearMonth) => {
    const params = new URLSearchParams(query);
    if (ym !== current) params.set("mes", ym);
    const search = params.toString();
    return `${basePath}${search ? `?${search}` : ""}${anchor}`;
  };

  return (
    <nav aria-label="Navegar entre meses" className="flex items-center justify-between gap-4 border-y-2 border-vinho py-4">
      {hasPrev ? (
        <Link href={href(prev)} scroll={false} className={linkClass}>
          <span aria-hidden className="transition-transform duration-300 ease-[var(--ease-cola)] group-hover:-translate-x-1">
            ←
          </span>
          <span className="capitalize">{formatMonthName(prev)}</span>
        </Link>
      ) : (
        <span aria-hidden className="w-16" />
      )}

      {month !== current && (
        <Link href={href(current)} scroll={false} className="rotulo bg-amarelo px-2 py-1">
          Mês atual
        </Link>
      )}

      {hasNext ? (
        <Link href={href(next)} scroll={false} className={linkClass}>
          <span className="capitalize">{formatMonthName(next)}</span>
          <span aria-hidden className="transition-transform duration-300 ease-[var(--ease-cola)] group-hover:translate-x-1">
            →
          </span>
        </Link>
      ) : (
        <span aria-hidden className="w-16" />
      )}
    </nav>
  );
}
