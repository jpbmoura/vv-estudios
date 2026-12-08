"use client";

import { useState, type ReactNode } from "react";

/** Remonta o conteúdo para repetir as animações de entrada */
export function Replay({ children, label = "Repetir" }: { children: ReactNode; label?: string }) {
  const [n, setN] = useState(0);
  return (
    <div>
      <button type="button" onClick={() => setN((v) => v + 1)} className="rotulo mb-6 border-2 border-vinho px-3 py-2 hover:bg-amarelo">
        ↻ {label}
      </button>
      <div key={n}>{children}</div>
    </div>
  );
}
