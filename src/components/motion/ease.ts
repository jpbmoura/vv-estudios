/** Saída suave (fades, menus) */
export const EASE = [0.22, 1, 0.36, 1] as const;
/** "Bate e cola": pequeno overshoot de recorte sendo colado */
export const COLA = [0.34, 1.56, 0.64, 1] as const;
/** Corte reto de tesoura */
export const CORTE = [0.76, 0, 0.24, 1] as const;
