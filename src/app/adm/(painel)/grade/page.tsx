import Link from "next/link";
import { DeleteButton } from "@/components/adm/DeleteButton";
import { ToggleBanner } from "@/components/adm/ToggleBanner";
import { WeeklyTimetable } from "@/components/escola/WeeklyTimetable";
import { buttonClass } from "@/components/ui/Button";
import { escola } from "@/content/escola";
import { WEEK, weekdayShort } from "@/content/weekdays";
import { getAllClassesFresh, type SchoolClass } from "@/lib/grade/queries";
import { buildTimetable, type TimetableBlock } from "@/lib/grade/timetable";
import { getGradeEnabledFresh } from "@/lib/settings";
import { timeRange } from "@/lib/time";
import { deleteClass, toggleClassActive, toggleGrade } from "../../grade-actions";

const linkClass = "link-sublinhado pb-1 rotulo";
const blockHref = (b: TimetableBlock) => `/adm/grade/${b.classId}`;
/** "Seg, Qua", na ordem de segunda a domingo */
const daysLabel = (days: number[]) =>
  WEEK.filter((d) => days.includes(d))
    .map((d) => weekdayShort[d])
    .join(", ");

export default async function AdmGradePage() {
  const [classes, enabled] = await Promise.all([getAllClassesFresh(), getGradeEnabledFresh()]);
  const timetable = buildTimetable(classes.filter((c) => c.active));

  return (
    <>
      <ToggleBanner
        enabled={enabled}
        label="Grade escolar"
        onText="A grade horária aparece na página da Escola."
        offText="A página da Escola fica no ar sem a grade. Você pode montar as aulas e habilitar quando estiver pronta."
        action={toggleGrade}
      />

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="rotulo">Grade escolar</span>
          <h1 className="mt-4 font-display text-display-m">Aulas da semana</h1>
        </div>
        <Link href="/adm/grade/nova" className={buttonClass("solid")}>
          <span className="relative">Nova aula</span>
        </Link>
      </div>

      {classes.length === 0 ? (
        <p className="py-20 text-center text-texto-suave">Nenhuma aula cadastrada.</p>
      ) : (
        <>
          <section className="mt-12">
            <h2 className="rotulo">Todas as aulas</h2>
            <ul className="mt-6 divide-y divide-linha border-y border-linha">
              {classes.map((c) => (
                <ClassRow key={c.id} schoolClass={c} />
              ))}
            </ul>
          </section>

          <section className="mt-16">
            <p className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-texto-suave">
              {!enabled && (
                <span className="border border-linha px-2.5 py-1 rotulo text-texto-suave">Pré-visualização: a grade está oculta no site.</span>
              )}
              Como aparece na Escola. Clique numa aula para editar.
            </p>
            {timetable.blocks.length > 0 ? (
              <>
                <h2 className="mb-10 font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.6rem)] leading-tight">{escola.grade.title}</h2>
                <WeeklyTimetable timetable={timetable} hrefFor={blockHref} fundo="creme" />
              </>
            ) : (
              <p className="border-y border-linha py-12 text-center text-texto-suave">Todas as aulas estão pausadas.</p>
            )}
          </section>
        </>
      )}
    </>
  );
}

function ClassRow({ schoolClass: c }: { schoolClass: SchoolClass }) {
  return (
    <li className="flex flex-col gap-4 py-6 md:flex-row md:items-center md:gap-8">
      <div className="w-44 shrink-0 text-sm">
        <span className={`block font-display text-xl ${c.active ? "text-texto" : "text-texto-suave"}`}>{timeRange(c.startTime, c.endTime)}</span>
        <span className="block text-texto-suave">{daysLabel(c.weekdays)}</span>
      </div>
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-3">
        <p className={`truncate text-lg ${c.active ? "text-texto" : "text-texto-suave"}`}>{c.title}</p>
        {c.biweekly && <Tag>{escola.grade.biweekly}</Tag>}
        {!c.active && <Tag muted>Pausada</Tag>}
      </div>
      <div className="flex shrink-0 items-center gap-6">
        <Link href={`/adm/grade/${c.id}`} className={linkClass}>
          Editar
        </Link>
        <form action={toggleClassActive}>
          <input type="hidden" name="id" value={c.id} />
          <input type="hidden" name="active" value={String(!c.active)} />
          <button type="submit" className={`${linkClass} cursor-pointer uppercase`}>
            {c.active ? "Pausar" : "Reativar"}
          </button>
        </form>
        <DeleteButton action={deleteClass.bind(null, c.id)} />
      </div>
    </li>
  );
}

function Tag({ children, muted = false }: { children: React.ReactNode; muted?: boolean }) {
  return (
    <span className={`rotulo px-2 py-1 text-[0.66rem] ${muted ? "border-2 border-linha text-texto-suave" : "bg-amarelo"}`}>
      {children}
    </span>
  );
}
