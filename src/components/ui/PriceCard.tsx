import type { Plan } from "@/content/planos";
import { whatsappLink } from "@/content/site";
import { Button } from "./Button";
import { Paragraphs } from "./Rich";

/** Plano (DS): nome em rótulo, preço grande em Abril, condição ao lado. `destaque`: cartão amarelo com sombra vinho. */
export function PriceCard({ plan, index, destaque = false }: { plan: Plan; index: number; destaque?: boolean }) {
  return (
    <article
      className={`descola flex h-full flex-col p-7 text-vinho md:p-8 ${
        destaque ? "bg-amarelo shadow-[var(--shadow-plano)]" : "bg-creme shadow-[var(--shadow-recorte)]"
      }`}
      style={{ "--descola-giro": index % 2 ? "1deg" : "-1deg" } as React.CSSProperties}
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="rotulo">{plan.title}</h3>
        <span aria-hidden className="font-display text-xl leading-none">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {plan.price ? (
        <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
          <span className="font-display text-display-m whitespace-nowrap">{plan.price}</span>
          <span className="text-legenda font-medium">{plan.unit}</span>
        </p>
      ) : (
        <p className="mt-6 font-display text-display-s">Sob avaliação.</p>
      )}

      {plan.details && (
        <ul className="mt-6 space-y-1.5 border-y-2 border-vinho py-4 text-legenda font-bold">
          {plan.details.map((d) => (
            <li key={d} className="flex items-baseline gap-2">
              <span aria-hidden>·</span>
              {d}
            </li>
          ))}
        </ul>
      )}

      <Paragraphs items={plan.body} className="mt-6 flex-1 text-corpo" />

      <Button
        href={whatsappLink(`Olá! Tenho interesse em: ${plan.title}.`)}
        variant={destaque ? "solid" : "outline"}
        className="mt-8 w-full justify-center"
      >
        {plan.cta}
      </Button>
    </article>
  );
}
