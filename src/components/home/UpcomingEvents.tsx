import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { Bloco } from "@/components/ui/Bloco";
import { Arrow, Button } from "@/components/ui/Button";
import { Rotulo } from "@/components/ui/Rotulo";
import { Titulo } from "@/components/ui/Titulo";
import { agenda, categoryLabel } from "@/content/agenda";
import { formatDay, formatDayWeekday, timeRange } from "@/lib/agenda/dates";
import { getUpcomingOccurrences, type Occurrence } from "@/lib/agenda/queries";
import { ponto } from "@/lib/texto";
import { getAgendaEnabled } from "@/lib/settings";

/** Os três próximos eventos. Com a agenda desligada, sem eventos ou sem banco, a seção simplesmente não aparece. */
export async function UpcomingEvents() {
  if (!(await getAgendaEnabled())) return null;

  let events: Occurrence[] = [];
  try {
    events = await getUpcomingOccurrences(3);
  } catch (err) {
    console.error("[home] erro ao carregar próximos eventos", err);
  }
  if (events.length === 0) return null;

  return (
    <Bloco cor="azul">
      <div className="container-page py-24 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <FadeIn>
              <Rotulo tarja="amarelo">{agenda.upcoming.eyebrow}</Rotulo>
            </FadeIn>
            <Titulo serif={ponto(agenda.upcoming.title)} className="mt-6" />
          </div>
          <FadeIn delay={0.2}>
            <Button href="/agenda" variant="creme">
              Ver agenda completa
            </Button>
          </FadeIn>
        </div>

        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {events.map((e, i) => (
            <FadeIn as="li" key={e.key} delay={i * 0.1}>
              <Link
                href={`/agenda?mes=${e.date.slice(0, 7)}`}
                className="descola group flex h-full flex-col bg-creme p-7 text-vinho shadow-[6px_8px_0_rgb(43_13_33/0.45)] md:p-8"
                style={{ "--descola-giro": i % 2 ? "1deg" : "-1deg" } as React.CSSProperties}
              >
                <span className="rotulo self-start bg-amarelo px-2 py-1">{categoryLabel(e.category)}</span>
                <span className="mt-6 font-display text-display-m">{formatDay(e.date)}</span>
                <span className="mt-2 text-legenda font-bold first-letter:uppercase">
                  {formatDayWeekday(e.date)} · {timeRange(e.startTime, e.endTime)}
                </span>
                <h3 className="mt-6 font-display text-display-s">{e.title}</h3>
                {e.location && <p className="mt-2 text-legenda">{e.location}</p>}
                <span className="rotulo mt-auto inline-flex items-center gap-2 pt-8">
                  Ver na agenda <Arrow />
                </span>
              </Link>
            </FadeIn>
          ))}
        </ol>
      </div>
    </Bloco>
  );
}
