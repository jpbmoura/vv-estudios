/** Títulos da marca fecham com ponto final ("Cabe o seu elenco."), sem duplicar pontuação. */
export function ponto(s: string) {
  return /[.!?…:]$/.test(s.trim()) ? s : `${s.trim()}.`;
}
