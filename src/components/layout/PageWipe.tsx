"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { blocoClasses, corDaRota } from "@/content/theme";

/** Vira true depois da primeira montagem no navegador: a carga inicial não ganha tarja (a intro já cobre). */
let montou = false;

/**
 * Transição entre páginas: uma tarja da cor da página de destino cruza a tela, como uma folha
 * de papel colorido passando, e o conteúdo entra logo atrás. O template remonta a cada navegação.
 */
export function PageWipe() {
  const pathname = usePathname();
  // Inicializador puro (StrictMode chama duas vezes); no servidor `montou` é sempre false
  const [ativa] = useState(() => typeof window !== "undefined" && montou);

  useEffect(() => {
    montou = true;
  }, []);

  if (!ativa) return null;
  return <span aria-hidden className={`tarja-pagina pointer-events-none fixed inset-0 z-[55] ${blocoClasses[corDaRota(pathname)]}`} />;
}
