import { mailtoLink, site, whatsappLink } from "@/content/site";

const items = [
  {
    label: "Endereço",
    href: site.mapsHref,
    lines: [site.address.street, `${site.address.district} · ${site.address.city}/${site.address.state}`, `CEP ${site.address.zip}`],
  },
  { label: "WhatsApp", href: whatsappLink(), lines: [site.phone] },
  { label: "E-mail", href: mailtoLink(), lines: [site.email] },
  { label: "Instagram", href: site.instagramHref, lines: [site.instagram] },
];

export function ContactList({ className = "" }: { className?: string }) {
  return (
    <dl className={`divide-y divide-linha border-y border-linha ${className}`}>
      {items.map((item) => {
        const newTab = item.href.startsWith("http");
        return (
          <div key={item.label} className="grid gap-2 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <dt className="rotulo pt-1.5">{item.label}</dt>
            <dd>
              <a
                href={item.href}
                {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="link-sublinhado break-words font-sans text-xl leading-snug font-bold md:text-2xl"
              >
                {item.lines.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </a>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
