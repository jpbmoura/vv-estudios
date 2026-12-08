import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "solid" | "outline" | "destaque" | "creme" | "text";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

const base =
  "group relative inline-flex items-center gap-3 font-sans text-base font-bold uppercase leading-none tracking-[0.06em] transition-[transform,box-shadow] duration-150 ease-out disabled:cursor-not-allowed disabled:opacity-45";

/** Botões chapados levantam do papel no hover (sombra dura de 4px), como no DS */
const solidos = "border-2 px-6 py-4 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 active:shadow-none disabled:hover:translate-0 disabled:hover:shadow-none";

const variants: Record<Variant, string> = {
  solid: `${solidos} border-acao bg-acao text-texto-acao hover:shadow-[4px_4px_0_var(--color-amarelo)]`,
  outline: `${solidos} border-current bg-transparent hover:shadow-[4px_4px_0_currentColor]`,
  destaque: `${solidos} border-amarelo bg-amarelo text-vinho hover:shadow-[4px_4px_0_var(--color-vinho)]`,
  creme: `${solidos} border-creme bg-creme text-vinho hover:shadow-[4px_4px_0_var(--color-vinho)]`,
  text: "text-sm tracking-[0.18em] underline decoration-2 underline-offset-[0.4em] decoration-transparent hover:decoration-current",
};

/** Mesmo visual para <button> (formulários do /adm), que o Button abaixo não cobre por ser link */
export function buttonClass(variant: Variant = "solid", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

export function Button({ href, children, variant = "solid", className = "" }: Props) {
  const external = /^(https?:|mailto:|tel:)/.test(href);
  const content = (
    <>
      <span>{children}</span>
      <Arrow />
    </>
  );
  const cls = buttonClass(variant, className);

  if (external) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {content}
        {newTab && <span className="sr-only"> (abre em nova aba)</span>}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}

/** Seta tipográfica (a marca não tem ícones): anda um passo no hover */
export function Arrow() {
  return (
    <span aria-hidden className="inline-block transition-transform duration-300 ease-[var(--ease-cola)] group-hover:translate-x-1">
      →
    </span>
  );
}
