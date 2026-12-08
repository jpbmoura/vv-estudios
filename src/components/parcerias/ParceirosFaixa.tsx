import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { Rotulo } from "@/components/ui/Rotulo";
import { parcerias } from "@/content/parcerias";
import { ParceiroMarca } from "./ParceiroMarca";

/** Faixa discreta da home com as instituições parceiras e o caminho para os benefícios. */
export function ParceirosFaixa() {
  return (
    <section aria-label="Instituições parceiras" className="container-page">
      <FadeIn className="flex flex-col gap-6 border-b-2 border-vinho/20 py-10 md:flex-row md:items-center md:justify-between md:gap-10">
        <Rotulo>Instituições parceiras</Rotulo>
        <ul className="flex flex-wrap items-center gap-4 md:gap-6">
          {parcerias.parceiros.map((p, i) => (
            <li key={p.nome}>
              <ParceiroMarca parceiro={p} indice={i} tamanho="p" />
            </li>
          ))}
        </ul>
        <Link href="/parcerias" className="rotulo link-sublinhado self-start md:self-auto">
          Ver benefícios <span aria-hidden>→</span>
        </Link>
      </FadeIn>
    </section>
  );
}
