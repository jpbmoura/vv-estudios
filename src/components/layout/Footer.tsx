import Link from "next/link";
import { mailtoLink, site, whatsappLink, type NavItem } from "@/content/site";
import { Recorte } from "../ui/Recorte";
import { LogoMark } from "./Logo";

export function Footer({ nav }: { nav: NavItem[] }) {
  return (
    <footer className="relative overflow-hidden bg-vinho text-creme">
      <Recorte
        nome="alongamento-2"
        tipo="adesivo"
        decorativo
        giro={-6}
        sizes="240px"
        className="pointer-events-none absolute -right-8 -bottom-20 hidden w-44 lg:block"
      />
      <div className="container-page relative grid gap-14 py-20 md:grid-cols-12 md:py-24">
        <div className="md:col-span-5">
          <Link href="/" aria-label="Vilela Vianna Estúdios, página inicial" className="inline-block">
            <LogoMark variant="escada" tinta="creme" width={240} alt="" />
          </Link>
          <p className="mt-8 max-w-xs font-display text-display-s">{site.tagline}</p>
        </div>

        <nav aria-label="Rodapé" className="md:col-span-3">
          <h2 className="rotulo text-amarelo">Navegação</h2>
          <ul className="mt-6 space-y-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-sublinhado text-corpo">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="rotulo text-amarelo">Visite o estúdio</h2>
          <address className="mt-6 space-y-3 text-corpo not-italic">
            <a href={site.mapsHref} target="_blank" rel="noopener noreferrer" className="link-sublinhado block">
              {site.address.street} · {site.address.district}
              <br />
              {site.address.city}/{site.address.state} · CEP {site.address.zip}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-sublinhado block">
              WhatsApp {site.phone}
            </a>
            <a href={mailtoLink()} className="link-sublinhado block break-all">
              {site.email}
            </a>
            <a href={site.instagramHref} target="_blank" rel="noopener noreferrer" className="link-sublinhado block">
              Instagram {site.instagram}
            </a>
          </address>
          <p className="rotulo mt-10 inline-block bg-amarelo px-2.5 py-1.5 text-vinho">Seg a sex · 19h</p>
        </div>
      </div>

      <div className="container-page relative border-t border-linha-escura py-6 text-legenda text-texto-suave-escuro">
        <p>
          © {new Date().getFullYear()} {site.name}. Curitiba, Paraná.
        </p>
      </div>
    </footer>
  );
}
