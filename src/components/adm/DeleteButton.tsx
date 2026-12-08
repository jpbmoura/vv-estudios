"use client";

import { useEffect, useState, useTransition } from "react";

/** Exclusão em dois cliques, sem window.confirm; `action` é uma server action já com o id (bind) */
export function DeleteButton({ action }: { action: () => Promise<void> }) {
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();

  // Desarma sozinho se ninguém confirmar
  useEffect(() => {
    if (!confirming) return;
    const t = setTimeout(() => setConfirming(false), 4000);
    return () => clearTimeout(t);
  }, [confirming]);

  const cls = "cursor-pointer pb-1 rotulo transition-colors duration-300 disabled:opacity-60";

  if (!confirming) {
    return (
      <button type="button" onClick={() => setConfirming(true)} className={`${cls} link-sublinhado text-texto-suave hover:text-erro`}>
        Excluir
      </button>
    );
  }

  return (
    <button type="button" disabled={pending} onClick={() => startTransition(() => action())} className={`${cls} text-erro hover:text-erro`}>
      {pending ? "Excluindo…" : "Confirmar exclusão"}
    </button>
  );
}
