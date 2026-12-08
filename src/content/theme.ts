/** As oito cores da marca. Ver /ds para contraste e usos. */
export type Cor = "rosa" | "creme" | "vinho" | "vermelho" | "laranja" | "amarelo" | "lima" | "azul";

/**
 * Cores "escuras" levam tinta creme. Em azul e vermelho o contraste só passa a partir de 24px
 * (ou 19px bold): texto corrido nesses blocos vai numa etiqueta creme.
 */
export const corEscura = (cor: Cor) => cor === "vinho" || cor === "azul" || cor === "vermelho";

/** Texto corrido pode ir direto sobre o fundo? (vinho/creme passam em todas as claras e no vinho) */
export const textoPequenoOk = (cor: Cor) => cor !== "azul" && cor !== "vermelho";

/** Classes de fundo + tinta de cada bloco (literais, para o Tailwind encontrar). */
export const blocoClasses: Record<Cor, string> = {
  rosa: "bg-rosa text-vinho",
  creme: "bg-creme text-vinho",
  vinho: "bg-vinho text-creme",
  vermelho: "bg-vermelho text-creme",
  laranja: "bg-laranja text-vinho",
  amarelo: "bg-amarelo text-vinho",
  lima: "bg-lima text-vinho",
  azul: "bg-azul text-creme",
};

/** Cor-assinatura de cada página: abre o hero e pinta a tarja da transição. */
export const corDaPagina: Record<string, Cor> = {
  "/": "rosa",
  "/escola": "lima",
  "/produtora": "vermelho",
  "/professores": "laranja",
  "/planos": "amarelo",
  "/parcerias": "azul",
  "/agenda": "azul",
  "/contato": "rosa",
};

export function corDaRota(pathname: string): Cor {
  if (pathname === "/") return corDaPagina["/"];
  const base = "/" + (pathname.split("/")[1] ?? "");
  return corDaPagina[base] ?? "rosa";
}
