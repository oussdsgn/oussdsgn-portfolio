import Link from "next/link";
import { footerLinks, site } from "@/data/site";
import { BackToTop } from "./BackToTop";
import { Clock } from "./Clock";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__id">
          <Link className="footer__word" href="/" aria-label={`${site.name}, home`}>{site.name}</Link>
          <p>{site.fullName}, designer in {site.city}.</p>
        </div>
        <ul className="footer__col" aria-label="Pages">
          {footerLinks.map((l) => (
            <li key={l.label}><Link href={l.href}>{l.label}</Link></li>
          ))}
        </ul>
        <ul className="footer__col" aria-label="Elsewhere">
          {site.socials.map((s) => (
            <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
          ))}
        </ul>
        <div className="footer__col footer__end">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <Clock className="clock" />
        </div>
        <p className="footer__copy">© {site.year} {site.fullName}</p>
        <BackToTop />
      </div>
    </footer>
  );
}
