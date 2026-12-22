import type React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { Cta } from "@/components/Cta";
import { Arrow } from "@/components/Logo";
import { apps, experiments, pageText, products, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Experiments",
  description: `Independent, self-initiated work by ${site.fullName}: typography, image-making and concepts made outside client briefs.`,
};

const two = (n: number) => String(n).padStart(2, "0");
const isPageAlt = (alt: string) => /page \d+$/i.test(alt);

export default function ExperimentsPage() {
  return (
    <>
      <div className="page-top">
        <div className="container">
          <header className="v-head">
            <h1 className="v-head__title" style={{ "--chars": 11 } as React.CSSProperties}><span className="line"><span>Experiments</span></span><sup className="v-head__count">{experiments.length}</sup></h1>
            {pageText.experimentsIntro && <p className="v-head__intro">{pageText.experimentsIntro}</p>}
          </header>

          {experiments.map((e, i) => {
            const [first, ...rest] = e.images;
            return (
              <section key={e.slug} id={e.slug} className="xp" aria-labelledby={`xp-${e.slug}`}>
                <div className="xp__text">
                  <p className="cs-kicker">
                    <span className="cs-kicker__n">{two(i + 1)}</span>
                    {[e.kind, e.year].filter(Boolean).join(" · ")}
                  </p>
                  <h2 id={`xp-${e.slug}`} className="xp__title">{e.title}</h2>
                  <p className="xp__labels">
                    <span>Self-initiated</span>
                    {e.aiAssisted && <span>AI-assisted</span>}
                  </p>
                  {e.summary && <p className="xp__summary">{e.summary}</p>}
                  {e.tools.length > 0 && <p className="xp__tools">{e.tools.join(", ")}</p>}
                  {e.link && <a className="link-line" href={e.link.href} target="_blank" rel="noopener noreferrer">{e.link.label} ↗</a>}
                </div>
                {first && (
                  <div className={`xp__media xp__media--${Math.min(rest.length, 6)}`}>
                    <Reveal as="figure" className="xp__lead">
                      <Image src={first.image} alt={first.alt} placeholder="blur" sizes="(max-width: 760px) 100vw, 58vw" />
                    </Reveal>
                    {rest.length > 0 && (
                      <div className="xp__rest">
                        {rest.map((im, j) => (
                          <Reveal as="figure" key={j} delay={(j % 3) * 70}>
                            <Image src={im.image} alt={im.alt} placeholder="blur" sizes="(max-width: 760px) 50vw, 20vw" />
                            {!isPageAlt(im.alt) && <figcaption className="cs-cap">{im.alt}</figcaption>}
                          </Reveal>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </section>
            );
          })}

          <section className="wk-section" aria-labelledby="xp-more">
            <p className="kicker"><span id="xp-more">More independent work</span></p>
            <ul className="index">
              {apps.length > 0 && (
                <li>
                  <Link className="index__row" href="/projects#apps">
                    <span className="index__n">{two(1)}</span>
                    <span className="index__title">Apps I design and build</span>
                    <span className="index__tag">{apps.map((a) => a.name).join(", ")}</span>
                    <span className="index__year">Work</span>
                    <Arrow className="index__arrow" />
                  </Link>
                </li>
              )}
              {products.length > 0 && (
                <li>
                  <Link className="index__row" href="/store">
                    <span className="index__n">{two(apps.length > 0 ? 2 : 1)}</span>
                    <span className="index__title">Free fonts and tools</span>
                    <span className="index__tag">{products.length} in the Store</span>
                    <span className="index__year">Store</span>
                    <Arrow className="index__arrow" />
                  </Link>
                </li>
              )}
            </ul>
          </section>
        </div>
      </div>
      <Cta />
    </>
  );
}
