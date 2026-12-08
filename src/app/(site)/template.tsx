import { PageWipe } from "@/components/layout/PageWipe";

/**
 * Entrada de cada página: a tarja da cor da página cruza a tela e o conteúdo sobe curto.
 * Em CSS para o conteúdo pintar antes da hidratação; o template remonta a cada navegação.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageWipe />
      <div className="page-in">{children}</div>
    </>
  );
}
