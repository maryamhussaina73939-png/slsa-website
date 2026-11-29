import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { brandIcons } from "@/components/ui/BrandIcons";
import { activeSocials, developer, navItems, siteConfig } from "@/lib/site";

export function Footer() {
  const socials = activeSocials();
  return (
    <footer className="bg-brand-deep relative overflow-hidden text-ivory/85">
      <div className="pattern-lines absolute inset-0" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="container-x relative grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr] lg:py-20">
        <div>
          <Logo size={84} />
          <p className="mt-6 font-display text-xl font-semibold text-ivory">{siteConfig.name}</p>
          <p className="mt-1 text-sm">{siteConfig.university}</p>
          <p className="mt-5 text-[0.72rem] font-bold uppercase tracking-[0.26em] text-gold">{siteConfig.slogan}</p>
        </div>

        <nav aria-label="Footer quick links">
          <h2 className="eyebrow mb-5 text-gold">Quick Links</h2>
          <ul className="space-y-3 text-sm">
            {navItems.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition hover:text-gold-soft">{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow mb-5 text-gold">Contact</h2>
          <address className="space-y-4 text-sm not-italic">
            <p className="flex gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-gold" /><span>{siteConfig.address[0]}<br />{siteConfig.address[1]}</span></p>
            <p className="flex gap-3"><Mail className="mt-0.5 size-4 shrink-0 text-gold" /><a href={`mailto:${siteConfig.email}`} className="break-all hover:text-gold-soft">{siteConfig.email}</a></p>
            <p className="flex gap-3"><Phone className="mt-0.5 size-4 shrink-0 text-gold" /><a href={`tel:${siteConfig.phoneHref}`} className="hover:text-gold-soft">{siteConfig.phone}</a></p>
          </address>
        </div>

        <div>
          <h2 className="eyebrow mb-5 text-gold">Follow Us</h2>
          {socials.length > 0 ? (
            <ul className="flex flex-wrap gap-3">
              {socials.map((s) => {
                const Icon = brandIcons[s.id];
                return (
                  <li key={s.id}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`SLSA on ${s.label}`}
                      className="grid size-11 place-items-center rounded-full border border-gold/40 text-gold-soft transition hover:bg-gold hover:text-burgundy"
                    >
                      <Icon className="size-5" />
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-sm text-ivory/70">Official social channels will be listed here once confirmed by the association.</p>
          )}
        </div>
      </div>

      <div className="relative border-t border-gold/20">
        <div className="container-x flex flex-col items-start justify-between gap-3 py-6 text-xs text-ivory/70 sm:flex-row sm:items-center">
          <p>© 2026 Sri Lankan Students Association — AIU. All rights reserved.</p>
          <p>
            Website designed and developed by{" "}
            <Link href="/developer" className="font-semibold text-gold-soft underline-offset-4 hover:underline">
              {developer.name}
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
