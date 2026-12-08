import Link from "next/link";
import { LogoMark } from "@/components/layout/Logo";
import { AdminNav } from "@/components/adm/AdminNav";
import { requireAdmin } from "@/lib/auth";
import { getAgendaEnabledFresh, getGradeEnabledFresh } from "@/lib/settings";
import { logout } from "../actions";

const siteLink = "link-sublinhado";

export default async function PainelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const [agendaEnabled, gradeEnabled] = await Promise.all([getAgendaEnabledFresh(), getGradeEnabledFresh()]);

  return (
    <>
      <header className="border-b-2 border-vinho">
        <div className="container-page flex min-h-16 flex-wrap items-center justify-between gap-x-10 gap-y-3 py-3">
          <div className="flex flex-wrap items-center gap-x-10 gap-y-3">
            <Link href="/adm" className="flex items-center gap-3">
              <LogoMark variant="linha" width={150} alt="Vilela Vianna Estúdios" />
              <span className="rotulo bg-vinho px-2 py-1 text-creme">Painel</span>
            </Link>
            <AdminNav />
          </div>
          <div className="rotulo flex items-center gap-6">
            {agendaEnabled && (
              <Link href="/agenda" target="_blank" className={siteLink}>
                Ver agenda
              </Link>
            )}
            {gradeEnabled && (
              <Link href="/escola#grade" target="_blank" className={siteLink}>
                Ver grade
              </Link>
            )}
            <form action={logout}>
              <button type="submit" className="link-sublinhado rotulo cursor-pointer">
                Sair
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="container-page py-12 md:py-16">{children}</main>
    </>
  );
}
