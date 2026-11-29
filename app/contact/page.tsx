import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { brandIcons } from "@/components/ui/BrandIcons";
import { Accordion } from "@/components/ui/Accordion";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/data/faqs";
import { activeSocials, siteConfig } from "@/lib/site";
import { subjectFromParam } from "@/lib/validations";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact the Sri Lankan Students Association (SLSA) at Al Bukhary International University — students, applicants, alumni and partners are welcome.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ subject?: string }> }) {
  const { subject } = await searchParams;
  const socials = activeSocials();
  const wa = siteConfig.whatsappNumber;
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <PageHero eyebrow="Get in touch" title="LET'S CONNECT.">
        Whether you are a current student, prospective applicant, alumnus, or university stakeholder, we would love to hear from you.
      </PageHero>

      <section className="section bg-ivory">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="space-y-8">
            <div>
              <p className="eyebrow text-maroon">Contact information</p>
              <span className="gold-rule mt-4" />
            </div>
            <address className="space-y-6 not-italic">
              <p className="flex gap-4"><MapPin className="mt-1 size-6 shrink-0 text-maroon" strokeWidth={1.5} /><span><span className="eyebrow block !text-[0.62rem] text-muted">Address</span><span className="font-semibold text-burgundy">{siteConfig.address[0]},<br />{siteConfig.address[1]}</span></span></p>
              <p className="flex gap-4"><Mail className="mt-1 size-6 shrink-0 text-maroon" strokeWidth={1.5} /><span><span className="eyebrow block !text-[0.62rem] text-muted">Email</span><a href={`mailto:${siteConfig.email}`} className="font-semibold text-burgundy hover:text-maroon">{siteConfig.email}</a></span></p>
              <p className="flex gap-4"><Phone className="mt-1 size-6 shrink-0 text-maroon" strokeWidth={1.5} /><span><span className="eyebrow block !text-[0.62rem] text-muted">Telephone</span><a href={`tel:${siteConfig.phoneHref}`} className="font-semibold text-burgundy hover:text-maroon">{siteConfig.phone}</a></span></p>
              <p className="flex gap-4"><MessageCircle className="mt-1 size-6 shrink-0 text-maroon" strokeWidth={1.5} /><span><span className="eyebrow block !text-[0.62rem] text-muted">WhatsApp</span>{wa ? <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-burgundy hover:text-maroon">+{wa}</a> : <span className="italic text-muted">Official number to be confirmed</span>}</span></p>
            </address>
            <div>
              <p className="eyebrow mb-4 text-maroon">Social media</p>
              {socials.length ? (
                <ul className="flex flex-wrap gap-3">
                  {socials.map((s) => { const Icon = brandIcons[s.id]; return (
                    <li key={s.id}><a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`SLSA on ${s.label}`} className="grid size-12 place-items-center rounded-full border border-maroon/30 text-maroon transition hover:bg-maroon hover:text-ivory"><Icon className="size-5" /></a></li>
                  ); })}
                </ul>
              ) : <p className="text-sm italic text-muted">Official SLSA accounts will be listed once confirmed.</p>}
            </div>
          </Reveal>
          <Reveal delay={0.1}><ContactForm defaultSubject={subjectFromParam(subject)} /></Reveal>
        </div>
      </section>

      <section className="bg-white" aria-label="Map">
        <div className="container-x py-16">
          <Reveal className="overflow-hidden rounded-[2rem] border border-line shadow-card">
            <iframe
              title="Map showing Al Bukhary International University, Alor Setar"
              src={`https://www.google.com/maps?q=${encodeURIComponent(siteConfig.mapQuery)}&output=embed`}
              className="h-[24rem] w-full border-0 sm:h-[30rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
          <p className="mt-4 text-center text-xs text-muted">Please confirm the pin and AIU&apos;s official address and telephone on aiu.edu.my before relying on them.</p>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="container-x max-w-4xl">
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" align="center" />
          <Reveal className="mt-12"><Accordion items={faqs} /></Reveal>
        </div>
      </section>
    </>
  );
}
