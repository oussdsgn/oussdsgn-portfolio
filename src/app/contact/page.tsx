import type React from "react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Clock } from "@/components/Clock";
import { Reveal } from "@/components/Reveal";
import { pageText, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.fullName}, a designer in ${site.city}: email, phone and a contact form.`,
};

export default function ContactPage() {
  return (
    <div className="page-top contact-page">
      <div className="container">
        <header className="v-head">
          <h1 className="v-head__title" style={{ "--chars": 7 } as React.CSSProperties}><span className="line"><span>Contact</span></span></h1>
          {pageText.contactTitle && <p className="v-head__intro">{pageText.contactTitle}</p>}
        </header>
        <div className="c-grid">
          <Reveal className="c-info">
            <a className="c-email" href={`mailto:${site.email}`}>{site.email}</a>
            <dl className="cs-facts">
              {site.phone && <div><dt>Phone / WhatsApp</dt><dd><a className="link-line" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></dd></div>}
              <div><dt>Based in</dt><dd>{site.city}, <Clock showCity={false} /> local time</dd></div>
              <div>
                <dt>Elsewhere</dt>
                <dd>
                  <ul className="c-social">
                    {site.socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label} ↗</a></li>)}
                  </ul>
                </dd>
              </div>
            </dl>
          </Reveal>
          <Reveal className="c-form" delay={100}>
            <p className="kicker"><span>Write to me</span></p>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </div>
  );
}
