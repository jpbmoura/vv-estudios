import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { LoginForm } from "@/components/adm/LoginForm";
import { LogoMark } from "@/components/layout/Logo";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/adm");

  return (
    <section className="container-page flex min-h-dvh flex-col items-center justify-center py-16 text-center">
      <LogoMark variant="escada" width={180} priority className="mb-10" />
      <span className="rotulo bg-vinho px-2 py-1 text-creme">Painel</span>
      <h1 className="mt-5 font-display text-display-m">Bastidores</h1>
      <LoginForm />
    </section>
  );
}
