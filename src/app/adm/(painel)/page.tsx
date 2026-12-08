import Link from "next/link";
import { EventList } from "@/components/agenda/EventList";
import { MonthCalendar } from "@/components/agenda/MonthCalendar";
import { MonthNav } from "@/components/agenda/MonthNav";
import { DeleteButton } from "@/components/adm/DeleteButton";
import { ToggleBanner } from "@/components/adm/ToggleBanner";
import { CancelOccurrenceButton, RestoreOccurrenceButton } from "@/components/adm/OccurrenceActions";
import { ViewTabs } from "@/components/adm/ViewTabs";
import { buttonClass } from "@/components/ui/Button";
import { adminViews, categoryLabel, occurrenceLabels, type AdminView } from "@/content/agenda";
import {
  currentMonth,
  formatDay,
  formatDayNumeric,
  formatDayWeekday,
  formatHour,
  formatMonth,
  parseMonth,
  timeRange,
} from "@/lib/agenda/dates";
import { getMonthAgendaFresh, type AgendaEvent, type Occurrence } from "@/lib/agenda/queries";
import { describeRecurrence } from "@/lib/agenda/recurrence";
import { getAgendaEnabledFresh } from "@/lib/settings";
import { deleteEvent, toggleAgenda } from "../actions";

export default async function AdmPage({ searchParams }: PageProps<"/adm">) {
  const { mes, visao } = await searchParams;
  const current = currentMonth();
  const month = parseMonth(mes) ?? current;
  const view: AdminView = adminViews.tabs.find((t) => t.value === visao)?.value ?? "lista";
  const [{ series, occurrences }, enabled] = await Promise.all([getMonthAgendaFresh(month), getAgendaEnabledFresh()]);

  const recurring = series.filter((s) => s.freq !== "none");
  const single = series.filter((s) => s.freq === "none");
  const byEvent = new Map<string, Occurrence[]>();
  for (const o of occurrences) byEvent.set(o.eventId, [...(byEvent.get(o.eventId) ?? []), o]);

  return (
    <>
      <ToggleBanner
        enabled={enabled}
        label="Agenda"
        onText="O menu, a página Agenda e os próximos eventos da home estão no ar."
        offText="Nada da agenda aparece para os visitantes. Você pode cadastrar eventos e habilitar quando estiver pronta."
        action={toggleAgenda}
        hidden={{ mes: month }}
      />

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="rotulo">Agenda</span>
          <h1 className="mt-4 font-display text-display-m first-letter:uppercase">{formatMonth(month)}</h1>
        </div>
        <Link href={`/adm/eventos/novo?mes=${month}`} className={buttonClass("solid")}>
          <span className="relative">Novo evento</span>
        </Link>
      </div>

      <div className="mt-10">
        <MonthNav month={month} current={current} basePath="/adm" query={view === "lista" ? undefined : `visao=${view}`} />
      </div>

      <ViewTabs view={view} month={month} current={current} />

      {series.length === 0 ? (
        <p className="py-20 text-center text-texto-suave">Nenhum evento cadastrado neste mês.</p>
      ) : view === "calendario" ? (
        <PreviewNote enabled={enabled} hint={adminViews.calendarHint}>
          <MonthCalendar month={month} occurrences={occurrences} hrefFor={occurrenceHref} className="hidden md:block" />
          <EventList occurrences={occurrences} now={new Date()} className="md:hidden" />
        </PreviewNote>
      ) : (
        <>
          {recurring.length > 0 && (
            <section className="mt-12">
              <h2 className="rotulo">Séries que se repetem</h2>
              <ul className="mt-6 divide-y divide-linha border-y border-linha">
                {recurring.map((s) => {
                  const dates = byEvent.get(s.id) ?? [];
                  return (
                    <li key={s.id} className="py-6">
                      <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
                        <div className="w-44 shrink-0 text-sm">
                          <span className="block font-display text-xl text-texto">{timeRange(s.startTime, s.endTime)}</span>
                          <span className="block text-texto-suave">{describeRecurrence(s)}</span>
                        </div>
                        <EventSummary event={s} />
                        <Actions id={s.id} month={month} />
                      </div>

                      {dates.length > 0 && (
                        <details className="group mt-5 md:ml-52">
                          <summary className="cursor-pointer list-none rotulo text-texto marker:hidden hover:text-texto">
                            <span aria-hidden className="mr-2 inline-block transition-transform duration-300 group-open:rotate-90">
                              →
                            </span>
                            {dates.length} {dates.length === 1 ? "data" : "datas"} neste mês
                            {dates.some((o) => o.cancelled || o.modified) && <span className="ml-3 text-texto-suave">· com alterações</span>}
                          </summary>
                          <ul className="mt-4 divide-y divide-linha border-y border-linha">
                            {dates.map((o) => (
                              <li key={o.key} className="flex flex-wrap items-center gap-x-6 gap-y-2 py-3 text-sm">
                                <span className={`w-40 ${o.cancelled ? "text-texto-suave line-through" : "text-texto"}`}>
                                  {formatDayNumeric(o.date)} · <span className="first-letter:uppercase">{formatDayWeekday(o.date)}</span>
                                </span>
                                <span className={`w-24 ${o.cancelled ? "text-texto-suave line-through" : "text-texto-suave"}`}>{timeRange(o.startTime, o.endTime)}</span>
                                {o.cancelled && <Tag tone="erro">{occurrenceLabels.cancelled}</Tag>}
                                {o.modified && <Tag>{occurrenceLabels.modified}</Tag>}
                                {o.modified && o.title !== s.title && <span className="text-texto-suave">“{o.title}”</span>}
                                <span className="ml-auto flex items-center gap-6">
                                  <Link href={`/adm/eventos/${s.id}/ocorrencias/${o.date}`} className={linkClass}>
                                    Alterar
                                  </Link>
                                  {o.cancelled || o.modified ? (
                                    <RestoreOccurrenceButton eventId={s.id} date={o.date} month={month} />
                                  ) : (
                                    <CancelOccurrenceButton eventId={s.id} date={o.date} month={month} />
                                  )}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </details>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {single.length > 0 && (
            <section className="mt-12">
              <h2 className="rotulo">Eventos únicos</h2>
              <ul className="mt-6 divide-y divide-linha border-y border-linha">
                {single.map((e) => (
                  <li key={e.id} className="flex flex-col gap-4 py-6 md:flex-row md:items-center md:gap-8">
                    <div className="w-44 shrink-0 text-sm">
                      <span className="block font-display text-xl text-texto">
                        {formatDay(e.startDate)} · {formatHour(e.startTime)}
                      </span>
                      <span className="block text-texto-suave first-letter:uppercase">{formatDayWeekday(e.startDate)}</span>
                    </div>
                    <EventSummary event={e} />
                    <Actions id={e.id} month={month} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </>
  );
}

/** Série: altera só a data; evento único: edita o próprio evento */
const occurrenceHref = (o: Occurrence) => (o.freq === "none" ? `/adm/eventos/${o.eventId}` : `/adm/eventos/${o.eventId}/ocorrencias/${o.date}`);

/** Moldura dos previews: dica de uso e aviso quando a agenda está oculta */
function PreviewNote({ enabled, hint, children }: { enabled: boolean; hint: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <p className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-texto-suave">
        {!enabled && <span className="border border-linha px-2.5 py-1 rotulo text-texto-suave">{adminViews.hidden}</span>}
        {hint}
      </p>
      {children}
    </section>
  );
}

const linkClass = "link-sublinhado pb-1 rotulo";

function EventSummary({ event }: { event: AgendaEvent }) {
  return (
    <div className="min-w-0 flex-1">
      <span className="rotulo text-texto">{categoryLabel(event.category)}</span>
      <p className="mt-1 truncate text-lg text-texto">{event.title}</p>
      {event.location && <p className="truncate text-sm text-texto-suave">{event.location}</p>}
    </div>
  );
}

function Actions({ id, month }: { id: string; month: string }) {
  return (
    <div className="flex shrink-0 items-center gap-6">
      <Link href={`/adm/eventos/${id}`} className={linkClass}>
        Editar
      </Link>
      <DeleteButton action={deleteEvent.bind(null, id, month)} />
    </div>
  );
}

function Tag({ children, tone = "destaque" }: { children: React.ReactNode; tone?: "destaque" | "erro" }) {
  return (
    <span className={`rotulo px-2 py-1 text-[0.66rem] ${tone === "erro" ? "border-2 border-erro text-erro" : "bg-amarelo"}`}>
      {children}
    </span>
  );
}
