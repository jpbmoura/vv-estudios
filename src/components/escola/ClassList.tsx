"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Paragraphs } from "../ui/Rich";
import { FadeIn } from "../motion/FadeIn";

type Item = { title: string; body: readonly string[] };

const slug = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/** Disciplinas numeradas; no desktop um índice fixo ao lado marca, com uma tarja amarela, a que está na tela. */
export function ClassList({ items }: { items: readonly Item[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-12 md:grid-cols-12 md:gap-16">
      <nav aria-label="Disciplinas" className="hidden md:col-span-4 md:block">
        <ol className="sticky top-28 space-y-1">
          {items.map((item, i) => (
            <li key={item.title}>
              <a
                href={`#${slug(item.title)}`}
                aria-current={active === i ? "true" : undefined}
                className={`flex items-baseline gap-3 px-2 py-1.5 font-bold transition-colors duration-150 ${
                  active === i ? "bg-amarelo" : "hover:bg-vinho/5"
                }`}
              >
                <span className="w-7 font-display text-base font-normal">{String(i + 1).padStart(2, "0")}</span>
                {item.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="md:col-span-8">
        {items.map((item, i) => (
          <ClassBlock key={item.title} item={item} index={i} onActive={setActive} />
        ))}
      </div>
    </div>
  );
}

function ClassBlock({ item, index, onActive }: { item: Item; index: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <article id={slug(item.title)} ref={ref} className="scroll-mt-28 border-t-2 border-vinho py-10 md:py-14">
      <FadeIn>
        <div className="flex items-baseline gap-5">
          <span className="font-display text-display-s leading-none">{String(index + 1).padStart(2, "0")}</span>
          <h3 className="font-display text-display-s">{item.title}</h3>
        </div>
        <Paragraphs items={item.body} className="mt-6 max-w-[62ch] text-corpo md:pl-14" />
      </FadeIn>
    </article>
  );
}
