import type { ReactNode } from "react";
import { blocoClasses, type Cor } from "@/content/theme";

type Props = {
  cor: Cor;
  children: ReactNode;
  /** papel amassado multiplicado por cima da cor (desligado no creme, que já é o papel) */
  papel?: boolean;
  /** deixa recortes passarem por cima da borda, sobre a seção seguinte */
  sangra?: boolean;
  as?: "section" | "div" | "footer" | "header";
  className?: string;
  id?: string;
  "aria-labelledby"?: string;
};

/**
 * Seção de largura total com uma cor chapada da paleta. A tinta (vinho ou creme) vem do
 * contraste do DS. Regra de composição: nunca dois blocos da mesma cor seguidos.
 */
export function Bloco({ cor, children, papel = cor !== "creme", sangra = false, as: Tag = "section", className = "", ...rest }: Props) {
  return (
    <Tag className={`relative isolate ${sangra ? "z-10" : "overflow-hidden"} ${blocoClasses[cor]} ${className}`} {...rest}>
      {papel && <span aria-hidden className="papel -z-10" />}
      {children}
    </Tag>
  );
}
