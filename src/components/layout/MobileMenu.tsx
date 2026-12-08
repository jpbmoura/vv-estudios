"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { site, whatsappLink, type NavItem } from "@/content/site";
import { Recorte } from "../ui/Recorte";
import { COLA, CORTE } from "../motion/ease";

/** Menu do celular: folha rosa cortada de cima para baixo, itens colados um a um. */
export function MobileMenu({ nav, pathname, onClose }: { nav: NavItem[]; pathname: string; onClose: () => void }) {
  const reduce = useReducedMotion();
  const navRef = useRef<HTMLElement>(null);

  // Foco no primeiro item; o conteúdo atrás fica inerte (o botão Fechar, no header, segue acessível)
  useEffect(() => {
    navRef.current?.querySelector("a")?.focus();
    const atras = document.querySelectorAll<HTMLElement>("main, footer, .whatsapp-fab");
    atras.forEach((el) => (el.inert = true));
    return () => atras.forEach((el) => (el.inert = false));
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const none = { duration: 0 };
  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-label="Menu"
      className="fixed inset-0 z-[45] flex flex-col overflow-hidden bg-rosa [--color-foco:var(--color-vinho)] pt-24 text-vinho xl:hidden"
      initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
      exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
      transition={reduce ? none : { duration: 0.45, ease: CORTE }}
      data-lenis-prevent
    >
      <span aria-hidden className="papel" />
      <Recorte nome="chute-polaina" tipo="adesivo" decorativo giro={8} sizes="160px" className="pointer-events-none absolute -right-6 bottom-20 w-32 opacity-90 sm:w-40" />

      <nav ref={navRef} aria-label="Páginas" className="container-page relative flex-1 overflow-y-auto">
        <ul>
          {nav.map((item, i) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <motion.li
                key={item.href}
                initial={{ opacity: 0, x: -12, rotate: -2 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                transition={reduce ? none : { duration: 0.35, ease: COLA, delay: 0.15 + i * 0.04 }}
              >
                <Link
                  href={item.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className="flex items-baseline gap-4 py-2"
                >
                  <span className="rotulo w-7">{String(i + 1).padStart(2, "0")}</span>
                  <span
                    className={`font-display text-[clamp(2rem,8vw,3rem)] leading-tight ${
                      active ? "bg-creme px-2 -rotate-1" : ""
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </nav>

      <div className="container-page relative flex flex-wrap gap-x-8 gap-y-2 border-t-2 border-vinho py-6 text-legenda font-bold">
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-sublinhado">
          WhatsApp {site.phone}
        </a>
        <a href={site.instagramHref} target="_blank" rel="noopener noreferrer" className="link-sublinhado">
          Instagram {site.instagram}
        </a>
      </div>
    </motion.div>
  );
}
