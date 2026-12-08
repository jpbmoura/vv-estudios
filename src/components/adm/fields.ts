/** Campos do /adm (tema creme do DS, sem enfeites): canto de 2px, borda vinho, foco azul */
export const inputClass =
  "w-full rounded-[2px] border-2 border-vinho/40 bg-white/60 px-4 py-3 text-base text-texto placeholder:text-texto-suave/80 transition-colors duration-150 focus:border-azul focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foco aria-[invalid=true]:border-erro";

export const labelClass = "rotulo mb-2 block";

export const errorClass = "mt-2 text-sm font-bold text-erro";

/** Opção marcável (checkbox/radio escondido) no formato de etiqueta */
export const chipClass =
  "rotulo cursor-pointer select-none border-2 border-vinho/40 px-4 py-2.5 transition-colors duration-150 hover:border-vinho has-[:checked]:border-vinho has-[:checked]:bg-amarelo has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-foco";
