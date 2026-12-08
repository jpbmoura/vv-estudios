import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/Button";
import { categoryLabel, occurrenceLabels } from "@/content/agenda";
import { formatDayWeekday, timeRange } from "@/lib/agenda/dates";
import type { Occurrence } from "@/lib/agenda/types";
import { EventDetail } from "./EventDetail";

/** Ocorrências do mês agrupadas por dia; as que já passaram ficam esmaecidas e a próxima ganha destaque. */
export function EventList({ occurrences, now, className = "" }: { occurrences: Occurrence[]; now: Date; className?: string }) {
  const days = new Map<string, Occurrence[]>();
  for (const o of occurrences) days.set(o.date, [...(days.get(o.date) ?? []), o]);
  const nextKey = occurrences.find((o) => !o.cancelled && new Date(o.startsAt) >= now)?.key;

  return (
    <ol className={`divide-y-2 divide-vinho border-b-2 border-vinho ${className}`}>
      {[...days].map(([date, dayItems]) => {
        const dayPast = dayItems.every((o) => new Date(o.endsAt) < now);
        return (
          <FadeIn as="li" key={date} y={16} className="grid gap-6 py-10 md:grid-cols-12 md:gap-10 md:py-14">
            <div className={`flex items-baseline gap-4 md:col-span-3 md:block ${dayPast ? "text-texto-suave" : ""}`}>
              <span className="block font-display text-display-l">{date.slice(8, 10)}</span>
              <span className="rotulo md:mt-3 md:block">{formatDayWeekday(date)}</span>
            </div>

            <ul className="space-y-10 md:col-span-9">
              {dayItems.map((o) => {
                const past = new Date(o.endsAt) < now;
                const isNext = o.key === nextKey;
                return (
                  <li key={o.key} className={`relative ${past || o.cancelled ? "text-texto-suave" : ""}`}>
                    <div className="rotulo flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className={o.cancelled ? "line-through" : ""}>{timeRange(o.startTime, o.endTime)}</span>
                      <span aria-hidden>·</span>
                      <span>{categoryLabel(o.category)}</span>
                      {o.cancelled && <span className="border-2 border-vinho px-2 py-0.5">{occurrenceLabels.cancelled}</span>}
                      {o.modified && !past && <span className="bg-laranja px-2 py-1">{occurrenceLabels.modified}</span>}
                      {isNext && <span className="bg-amarelo px-2 py-1">Próximo</span>}
                      {past && !o.cancelled && <span className="text-texto-suave">Já aconteceu</span>}
                    </div>
                    <h3 className={`mt-3 font-display text-display-s ${o.cancelled ? "line-through decoration-1" : ""}`}>
                      {o.title}
                    </h3>
                    {o.location && <p className="mt-2 text-legenda font-bold">{o.location}</p>}
                    {o.detail && !o.cancelled && <EventDetail text={o.detail} />}
                    {o.link && !past && !o.cancelled && (
                      <div className="mt-6">
                        <Button href={o.link} variant="text">
                          Mais informações
                        </Button>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </FadeIn>
        );
      })}
    </ol>
  );
}
