import { FadeIn } from "@/components/motion/FadeIn";
import { Bloco } from "@/components/ui/Bloco";
import { Button } from "@/components/ui/Button";
import { Rotulo } from "@/components/ui/Rotulo";
import { Titulo } from "@/components/ui/Titulo";
import { maiorDesconto, parcerias } from "@/content/parcerias";
import { ParceiroAdesivo } from "./ParceiroAdesivo";

/**
 * Destaque das parcerias na home: bloco lima com uma fita rolando por cima e os descontos
 * como adesivos que colam no papel ao entrar. Feito para não passar batido no scroll.
 */
export function ParceirosDestaque() {
  const { home } = parcerias;
  const itensFita = [
    `Até ${maiorDesconto}% de desconto`,
    ...parcerias.parceiros.map((p) => `${p.nome} −${p.desconto}%`),
  ];

  return (
    <Bloco cor="lima" aria-labelledby="parcerias-home">
      {/* Fita rolando: decorativa, o mesmo conteúdo está nos adesivos */}
      <div aria-hidden className="-mx-4 -rotate-[1.5deg] bg-vinho py-3 text-creme mt-8 shadow-[var(--shadow-plano)]">
        <div className="fita-rolando flex w-max">
          {[0, 1].map((copia) => (
            <ul key={copia} className="flex shrink-0 items-center">
              {[...itensFita, ...itensFita].map((t, i) => (
                <li key={i} className="flex items-center whitespace-nowrap">
                  <span className="rotulo px-6 text-sm">{t}</span>
                  <span className="text-amarelo">✶</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="container-page grid items-center gap-14 py-20 md:grid-cols-12 md:gap-10 md:py-28">
        <div className="md:col-span-5">
          <FadeIn>
            <Rotulo>{home.rotulo}</Rotulo>
          </FadeIn>
          <h2 id="parcerias-home" className="sr-only">
            {home.sans} até {maiorDesconto}% de desconto
          </h2>
          <div aria-hidden>
            <Titulo as="div" sans={home.sans} serif={`até ${maiorDesconto}% off.`} size="l" className="mt-6" />
          </div>
          <FadeIn delay={0.15} className="mt-8">
            <p className="max-w-[40ch] text-corpo">{home.body}</p>
          </FadeIn>
          <FadeIn delay={0.25} className="mt-10">
            <Button href="/parcerias">{home.cta}</Button>
          </FadeIn>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 md:col-span-7 md:gap-6">
          {parcerias.parceiros.map((p, i) => (
            <li key={p.nome}>
              <ParceiroAdesivo parceiro={p} indice={i} />
            </li>
          ))}
        </ul>
      </div>
    </Bloco>
  );
}
