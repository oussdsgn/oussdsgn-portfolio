import Link from "next/link";
import { pageText, site } from "@/data/site";
import { Reveal } from "./Reveal";

/** The closing contact block on every page: a short line, the email, and the ways to reach me. */
export function Cta() {
  return (
    <section className="cta" data-header-dark aria-labelledby="cta-title">
      <div className="container cta__inner">
        <Reveal as="h2" className="cta__title">
          {pageText.ctaTitle.map((l, i) => (
            <span key={i} className={i ? "cta__line cta__line--serif" : "cta__line"}>{l}</span>
          ))}
        </Reveal>
        <div className="cta__side">
          <a className="cta__email" href={`mailto:${site.email}`}>{site.email}</a>
          <ul className="cta__links">
            <li><Link href="/contact">Contact form</Link></li>
            {site.socials.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
