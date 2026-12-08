"use client";

import { MotionConfig } from "motion/react";

/**
 * Com prefers-reduced-motion, o motion pula direto para o estado final das transformações
 * (só a opacidade ainda muda). Assim os componentes não precisam escolher `initial` pelo
 * useReducedMotion(), o que divergia entre servidor e cliente e quebrava a hidratação.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
