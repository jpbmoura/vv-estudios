type Tarja = "amarelo" | "creme" | "vinho";

const tarjas: Record<Tarja, string> = {
  amarelo: "bg-amarelo text-vinho",
  creme: "bg-creme text-vinho",
  vinho: "bg-vinho text-creme",
};

/**
 * Rótulo numerado de seção: "01 / QUEM SOMOS". Special Gothic Bold 13px, caixa-alta.
 * Sobre azul ou vermelho vai numa tarja (texto pequeno não tem contraste direto ali).
 */
export function Rotulo({
  children,
  numero,
  tarja,
  className = "",
  as: Tag = "p",
}: {
  children: React.ReactNode;
  numero?: number;
  tarja?: Tarja;
  className?: string;
  as?: "p" | "span" | "h2" | "h3";
}) {
  return (
    <Tag className={`rotulo ${tarja ? `inline-block px-2.5 py-1.5 ${tarjas[tarja]}` : ""} ${className}`}>
      {numero !== undefined && (
        <>
          {String(numero).padStart(2, "0")}
          <span aria-hidden> / </span>
          <span className="sr-only">, </span>
        </>
      )}
      {children}
    </Tag>
  );
}
