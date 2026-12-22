import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { Cta } from "@/components/Cta";
import { Arrow } from "@/components/Logo";
import { Rich } from "@/components/Rich";
import { apps, clients, experience, pageText, products, selectedWorks, site, testimonials, type Project } from "@/data/site";

/** "Packaging", "Campaign · 2025": the first tag, plus the year when it's known. */
const meta = (p: Project) => [p.tags[0], p.year && !p.year.startsWith("TODO") ? p.year : null].filter(Boolean).join(" · ");
const two = (n: number) => String(n).padStart(2, "0");

export default function Home() {
  const [lead, ...rest] = selectedWorks;
  const featured = rest.slice(0, 4);
  const quote = testimonials[0];

  // Tells search engines this site belongs to a person (name, role, city, profiles).
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.fullName,
    alternateName: site.name,
    jobTitle: "Multidisciplinary designer",
    url: "https://oussdsgn.vercel.app",
    address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "DZ" },
    sameAs: site.socials.map((s) => s.href),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      {/* 1 · Statement, lead image and the index of featured work */}
      <section className="h-hero" aria-labelledby="h-title">
        <div className="container">
          <h1 id="h-title" className="h-hero__title">
            {pageText.heroTitle.map((l, i) => (
              <span key={i} className="line"><span><Rich text={l} /></span></span>
            ))}
          </h1>
          <div className="h-hero__grid">
            <div className="h-hero__lede">
              <p className="h-hero__statement">{pageText.homeIntro}</p>
              {pageText.homeIntroText.map((t, i) => <p key={i} className="h-hero__sub">{t}</p>)}
            </div>
            {lead && (
              <div className="h-hero__lead">
                <Link href={`/projects/${lead.slug}`} data-cursor="View">
                  <Image src={lead.cover ?? lead.image} alt={lead.title} placeholder="blur" priority sizes="(max-width: 760px) 100vw, 55vw" />
                </Link>
                <p className="caption"><span>{lead.title}</span><span>{meta(lead)}</span></p>
              </div>
            )}
          </div>

          <ol className="index" aria-label="Featured projects">
            {selectedWorks.map((p, i) => (
              <li key={p.slug}>
                <Link className="index__row" href={`/projects/${p.slug}`}>
                  <span className="index__n">{two(i + 1)}</span>
                  <span className="index__title">{p.title}</span>
                  <span className="index__tag">{p.tags[0]}</span>
                  <span className="index__year">{p.year && !p.year.startsWith("TODO") ? p.year : ""}</span>
                  <Arrow className="index__arrow" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 2 · Featured work, composed rather than gridded */}
      <section className="h-feat" aria-labelledby="h-feat-title">
        <div className="container">
          <p className="kicker"><span id="h-feat-title">Selected work</span><Link href="/projects">All work <Arrow /></Link></p>
          {featured.map((p, i) => (
            <Reveal key={p.slug} className={`feat feat--${i % 2 ? "b" : "a"}`}>
              <Link className="feat__media" href={`/projects/${p.slug}`} data-cursor="View">
                <Image src={p.cover ?? p.image} alt={p.title} placeholder="blur" sizes="(max-width: 760px) 100vw, 66vw" />
              </Link>
              <div className="feat__text">
                <p className="feat__meta">{two(i + 2)} · {meta(p)}</p>
                <h2 className="feat__title"><Link href={`/projects/${p.slug}`}>{p.title}</Link></h2>
                {p.info?.[0] && <p className="feat__desc">{p.info[0]}</p>}
                <Link className="link-line" href={`/projects/${p.slug}`}>See the project</Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3 · How I work */}
      {pageText.approach.length > 0 && (
        <section className="h-approach" aria-labelledby="h-approach-title">
          <div className="container">
            <p className="kicker"><span id="h-approach-title">How I work</span></p>
            <ol className="approach">
              {pageText.approach.map((a, i) => (
                <Reveal as="li" key={a.title} className="approach__item" delay={i * 80}>
                  <span className="approach__n">{two(i + 1)}</span>
                  <h3 className="approach__title">{a.title}</h3>
                  {a.text && <p className="approach__text">{a.text}</p>}
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* 4 · Independent work: apps and resources made outside client briefs */}
      {(apps.length > 0 || products.length > 0) && (
        <section className="h-indie" aria-labelledby="h-indie-title">
          <div className="container">
            <p className="kicker"><span id="h-indie-title">Independent work</span><Link href="/experiments">Experiments <Arrow /></Link></p>
            <div className="indie">
              {apps.map((a) => {
                const pic = a.thumbnail ?? a.screen ?? a.icon;
                return (
                  <Reveal key={a.name} className="indie__item">
                    <Link href="/projects#apps">
                      {pic && <span className="indie__media"><Image src={pic} alt={`${a.name}`} placeholder="blur" sizes="(max-width: 760px) 50vw, 22vw" /></span>}
                      <span className="indie__name">{a.name}</span>
                      <span className="indie__meta">App · {a.status}</span>
                    </Link>
                  </Reveal>
                );
              })}
              {products.length > 0 && (
                <Reveal className="indie__item indie__item--store">
                  <Link href="/store">
                    <span className="indie__media indie__media--store">
                      <span className="indie__count">{two(products.length)}</span>
                      <span>free fonts and tools</span>
                    </span>
                    <span className="indie__name">Store</span>
                    <span className="indie__meta">{[...new Set(products.map((p) => p.kind))].join(" · ")}</span>
                  </Link>
                </Reveal>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 5 · Credibility: clients, experience, one real quote */}
      <section className="h-cred" aria-labelledby="h-cred-title">
        <div className="container">
          <p className="kicker"><span id="h-cred-title">Clients and experience</span><Link href="/about">About me <Arrow /></Link></p>
          {clients.length > 0 && (
            <ul className="logos" aria-label="Clients">
              {clients.map((c) => (
                <li key={c.name}><Image src={c.image} alt={c.name} sizes="140px" /></li>
              ))}
            </ul>
          )}
          <div className="cred">
            <ol className="cred__jobs">
              {experience.slice(0, 4).map((j) => (
                <li key={j.company + j.role}>
                  <span className="cred__period">{j.period}</span>
                  <span className="cred__company">{j.company}</span>
                  <span className="cred__role">{j.role}</span>
                </li>
              ))}
            </ol>
            {quote && (
              <Reveal as="figure" className="cred__quote">
                <blockquote>“{quote.quote}”</blockquote>
                <figcaption><b>{quote.name}</b>{quote.role}</figcaption>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* 6 · Contact */}
      <Cta />
    </>
  );
}
