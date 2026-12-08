import Link from "next/link";
import { categoryLabel, occurrenceLabels, weekdayShort } from "@/content/agenda";
import { formatHour, todayKey, type YearMonth } from "@/lib/agenda/dates";
import { monthWeeks } from "@/lib/agenda/calendar";
import type { Occurrence } from "@/lib/agenda/types";

type Props = {
  month: YearMonth;
  occurrences: Occurrence[];
  className?: string;
  /** Link de cada ocorrência (o /adm usa para abrir a edição) */
  hrefFor?: (o: Occurrence) => string;
};

/** Calendário do mês (domingo a sábado) com as ocorrências de cada dia. Só no desktop; no celular a página usa a EventList. */
export function MonthCalendar({ month, occurrences, className = "", hrefFor }: Props) {
  const today = todayKey();
  const byDay = new Map<string, Occurrence[]>();
  for (const o of occurrences) byDay.set(o.date, [...(byDay.get(o.date) ?? []), o]);

  return (
    <div className={className}>
      <div className="grid grid-cols-7 border-b-2 border-vinho">
        {weekdayShort.map((d) => (
          <span key={d} className="rotulo px-3 py-4">
            {d}
          </span>
        ))}
      </div>

      <ol className="grid grid-cols-7 border-l border-linha">
        {monthWeeks(month)
          .flat()
          .map(({ date, inMonth }) => {
            const items = inMonth ? (byDay.get(date) ?? []) : [];
            const isToday = inMonth && date === today;
            const past = date < today;
            return (
              <li
                key={date}
                aria-hidden={!inMonth || undefined}
                className={`relative min-h-36 border-r border-b border-linha p-3 ${inMonth ? "" : "bg-vinho/5"} ${
                  isToday ? "outline-2 -outline-offset-2 outline-vinho" : ""
                }`}
              >
                <span
                  className={`inline-block font-display text-2xl leading-none ${!inMonth ? "text-vinho/20" : past ? "text-texto-suave" : isToday ? "bg-amarelo px-1.5 py-0.5" : ""}`}
                >
                  {Number(date.slice(8, 10))}
                </span>
                {items.length > 0 && (
                  <ul className={`mt-3 space-y-2 ${past ? "text-texto-suave" : ""}`}>
                    {items.map((o) => {
                      const content = (
                        <>
                          <span className={`block font-bold ${o.cancelled ? "text-texto-suave line-through" : ""}`}>
                            {formatHour(o.startTime)}
                            {o.cancelled && <span className="sr-only"> ({occurrenceLabels.cancelled})</span>}
                          </span>
                          <span className={`line-clamp-2 ${o.cancelled ? "text-texto-suave line-through" : ""}`}>{o.title}</span>
                        </>
                      );
                      return (
                        <li key={o.key} title={`${o.title} · ${categoryLabel(o.category)}${o.cancelled ? ` · ${occurrenceLabels.cancelled}` : ""}`} className="border-l-4 border-amarelo bg-amarelo/25 text-xs leading-snug">
                          {hrefFor ? (
                            <Link href={hrefFor(o)} className="block py-0.5 pl-2 transition-colors duration-150 hover:bg-amarelo">
                              {content}
                            </Link>
                          ) : (
                            <div className="py-0.5 pl-2">{content}</div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
      </ol>
    </div>
  );
}
