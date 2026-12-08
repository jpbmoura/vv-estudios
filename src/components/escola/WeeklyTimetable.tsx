import Link from "next/link";
import { escola } from "@/content/escola";
import { weekdayNames, weekdayShort } from "@/content/weekdays";
import type { Timetable, TimetableBlock } from "@/lib/grade/timetable";

const headClass = "rotulo";

/** Fundo das células: o mesmo do bloco onde a grade está (lima no site, creme no /adm) */
const fundos = { lima: "bg-lima", creme: "bg-creme" } as const;

function BiweeklyTag() {
  return <span className="rotulo mt-3 inline-block bg-vinho px-2 py-1 text-[0.66rem] text-creme">{escola.grade.biweekly}</span>;
}

/**
 * Grade horária da semana: linhas são os horários, colunas os dias da semana que têm aula.
 * Uma aula ocupa todas as linhas do seu horário; aulas sobrepostas no mesmo dia dividem a coluna.
 * As linhas da tabela são o fundo vinho aparecendo pelo `gap-0.5`. Dias em Abril, como no brandbook.
 */
export function WeeklyTimetable({
  timetable,
  hrefFor,
  fundo = "lima",
}: {
  timetable: Timetable;
  hrefFor?: (b: TimetableBlock) => string;
  fundo?: keyof typeof fundos;
}) {
  const { columns, rows, blocks } = timetable;
  const bg = fundos[fundo];

  // Primeira coluna de grade de cada dia (a 1ª é a dos horários)
  const firstCol = new Map<number, number>();
  let col = 2;
  for (const c of columns) {
    firstCol.set(c.weekday, col);
    col += c.lanes;
  }
  const totalLanes = col - 2;

  // Células vazias: todo (linha, coluna) que nenhuma aula cobre precisa de fundo próprio
  const covered = new Set<string>();
  for (const b of blocks) for (let r = b.row; r < b.row + b.span; r++) covered.add(`${r}:${firstCol.get(b.weekday)! + b.lane}`);
  const empty: { row: number; col: number }[] = [];
  rows.forEach((_, r) => {
    for (let c = 2; c < col; c++) if (!covered.has(`${r}:${c}`)) empty.push({ row: r, col: c });
  });

  return (
    <>
      {/* Desktop: tabela */}
      <div
        className="hidden gap-0.5 border-2 border-vinho bg-vinho md:grid"
        style={{
          gridTemplateColumns: `minmax(6.5rem, auto) repeat(${totalLanes}, minmax(0, 1fr))`,
          gridTemplateRows: `auto repeat(${rows.length}, minmax(6.5rem, auto))`,
        }}
      >
        <div className={`flex items-center justify-center px-4 py-6 ${bg} ${headClass}`}>{escola.grade.timeHeader}</div>
        {columns.map((c) => (
          <div
            key={c.weekday}
            className={`flex items-center justify-center px-4 py-5 font-display text-dia uppercase ${bg}`}
            style={{ gridColumn: `${firstCol.get(c.weekday)} / span ${c.lanes}` }}
          >
            <abbr title={weekdayNames[c.weekday]} className="no-underline">
              {weekdayShort[c.weekday]}
            </abbr>
          </div>
        ))}

        {rows.map((r, i) => (
          <div key={r.start} className={`flex items-center justify-center px-4 text-center text-corpo font-bold ${bg}`} style={{ gridColumn: 1, gridRow: i + 2 }}>
            {r.start} – {r.end}
          </div>
        ))}

        {empty.map((e) => (
          <div key={`${e.row}:${e.col}`} aria-hidden className={bg} style={{ gridColumn: e.col, gridRow: e.row + 2 }} />
        ))}

        {blocks.map((b) => {
          const cell = {
            className: "flex min-w-0 flex-col items-center justify-center bg-creme px-3 py-6 text-center transition-colors duration-150 hover:bg-amarelo",
            style: { gridColumn: firstCol.get(b.weekday)! + b.lane, gridRow: `${b.row + 2} / span ${b.span}` },
          };
          const content = (
            <>
              <span className="max-w-full text-[clamp(0.9rem,0.6rem+0.5vw,1.25rem)] leading-tight font-bold text-balance break-words">{b.title}</span>
              {b.biweekly && <BiweeklyTag />}
              <span className="sr-only">
                {weekdayNames[b.weekday]}, {b.startTime} às {b.endTime}
              </span>
            </>
          );
          return hrefFor ? (
            <Link key={b.key} href={hrefFor(b)} {...cell}>
              {content}
            </Link>
          ) : (
            <div key={b.key} {...cell}>
              {content}
            </div>
          );
        })}
      </div>

      {/* Celular: um bloco por dia, sem rolagem lateral */}
      <ol className="divide-y-2 divide-vinho border-y-2 border-vinho md:hidden">
        {columns.map((c) => (
          <li key={c.weekday} className="py-8">
            <h3 className="font-display text-dia uppercase">
              <abbr title={weekdayNames[c.weekday]} className="no-underline">
                {weekdayShort[c.weekday]}
              </abbr>
            </h3>
            <ul className="mt-5 space-y-5">
              {blocks
                .filter((b) => b.weekday === c.weekday)
                .sort((a, b) => a.startTime.localeCompare(b.startTime))
                .map((b) => {
                  const row = "grid grid-cols-[6.5rem_1fr] items-baseline gap-4";
                  const content = (
                    <>
                      <span className="text-legenda font-bold">
                        {b.startTime} – {b.endTime}
                      </span>
                      <span>
                        <span className="block text-xl leading-tight font-bold">{b.title}</span>
                        {b.biweekly && <BiweeklyTag />}
                      </span>
                    </>
                  );
                  return (
                    <li key={b.key}>
                      {hrefFor ? (
                        <Link href={hrefFor(b)} className={`${row} link-sublinhado`}>
                          {content}
                        </Link>
                      ) : (
                        <div className={row}>{content}</div>
                      )}
                    </li>
                  );
                })}
            </ul>
          </li>
        ))}
      </ol>
    </>
  );
}
