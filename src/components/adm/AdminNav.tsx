"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/adm", label: "Agenda", match: (p: string) => p === "/adm" || p.startsWith("/adm/eventos") },
  { href: "/adm/grade", label: "Grade escolar", match: (p: string) => p.startsWith("/adm/grade") },
];

/** Módulos do painel; cada um tem o seu liga/desliga */
export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Módulos" className="flex items-center gap-2">
      {items.map((item) => {
        const active = item.match(pathname);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`rotulo px-2.5 py-1.5 transition-colors duration-150 ${active ? "bg-amarelo" : "hover:bg-vinho/5"}`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
