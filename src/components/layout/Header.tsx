"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/content/site";
import { LogoMark } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { EASE } from "../motion/ease";

export function Header({ nav }: { nav: NavItem[] }) {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [rolou, setRolou] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const botaoRef = useRef<HTMLButtonElement>(null);
  const fechar = () => {
    setOpen(false);
    botaoRef.current?.focus();
  };

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setRolou(y > 40);
    setHidden(y > 240 && y > prev);
  });

  // Fecha o menu ao trocar de página
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.documentElement.classList.toggle("lenis-stopped", open);
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  // Logo vertical no topo; ao rolar, a versão em uma linha (faixa mais baixa)
  const compacto = rolou && !open;

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ duration: 0.45, ease: EASE }}
        onFocusCapture={() => setHidden(false)}
      >
        <div
          className={`border-b-2 transition-colors duration-300 ${
            open ? "border-transparent bg-rosa" : compacto ? "border-vinho bg-fundo" : "border-transparent bg-fundo"
          }`}
        >
          <div className={`container-page flex items-center justify-between transition-[height] duration-300 ${compacto ? "h-16" : "h-20"}`}>
            <Link href="/" aria-label="Vilela Vianna Estúdios, página inicial" className="relative block h-12 w-[190px]">
              <span className={`absolute top-1/2 left-0 -translate-y-1/2 transition-opacity duration-300 ${compacto ? "opacity-0" : "opacity-100"}`}>
                {/* destino do voo do logo na intro */}
                <span data-logo-alvo className="block">
                  <LogoMark variant="vertical" width={124} alt="" priority />
                </span>
              </span>
              <span className={`absolute top-1/2 left-0 -translate-y-1/2 transition-opacity duration-300 ${compacto ? "opacity-100" : "opacity-0"}`}>
                <LogoMark variant="linha" width={190} alt="" />
              </span>
            </Link>

            <nav aria-label="Principal" className="hidden xl:block">
              <ul className="flex items-center gap-7">
                {nav.map((item) => {
                  const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className="link-sublinhado rotulo py-1 tracking-[0.2em] text-texto"
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <button
              ref={botaoRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="rotulo relative z-50 flex items-center gap-3 border-2 border-vinho px-3 py-2 text-vinho xl:hidden"
            >
              {open ? "Fechar" : "Menu"}
              <span aria-hidden className="font-sans text-lg leading-none tracking-normal">
                {open ? "×" : "≡"}
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>{open && <MobileMenu nav={nav} pathname={pathname} onClose={fechar} />}</AnimatePresence>
    </>
  );
}
