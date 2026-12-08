import { SiteChrome } from "@/components/layout/SiteChrome";
import { Bloco } from "@/components/ui/Bloco";
import { Button } from "@/components/ui/Button";
import { Recorte } from "@/components/ui/Recorte";
import { Rotulo } from "@/components/ui/Rotulo";
import { Titulo } from "@/components/ui/Titulo";

// Fica na raiz (fora do grupo (site)) para pegar qualquer URL, então traz a moldura do site consigo
export default function NotFound() {
  return (
    <SiteChrome>
      <Bloco cor="rosa" className="flex min-h-[80svh] items-center py-20">
        <div className="container-page grid items-center gap-12 md:grid-cols-12">
          <div className="md:col-span-8">
            <Rotulo tarja="creme">Erro 404</Rotulo>
            <Titulo as="h1" immediate size="l" sans="A cortina ainda" serif="não abriu aqui." className="mt-6" />
            <p className="hero-in mt-8 max-w-md text-lead" style={{ "--d": "0.4s" } as React.CSSProperties}>
              A página que você procura não existe ou mudou de endereço.
            </p>
            <div className="hero-in mt-10" style={{ "--d": "0.55s" } as React.CSSProperties}>
              <Button href="/">Voltar ao início</Button>
            </div>
          </div>
          {/* "Quebre a perna": o sapato de sapateado, como no brandbook */}
          <Recorte nome="sapateado-2" immediate decorativo delay={0.3} giro={-10} sizes="300px" className="mx-auto w-48 md:col-span-4 md:w-full md:max-w-72" />
        </div>
      </Bloco>
    </SiteChrome>
  );
}
