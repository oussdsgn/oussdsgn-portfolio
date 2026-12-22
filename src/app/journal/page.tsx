import type React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { Reveal } from "@/components/Reveal";
import { Cta } from "@/components/Cta";
import { articles, pageText } from "@/data/site";

export const metadata: Metadata = {
  title: "Journal",
  description: pageText.journalIntro,
};

export default function JournalPage() {
  const [lead, ...rest] = articles;
  return (
    <>
      <div className="page-top">
        <div className="container">
          <header className="v-head">
            <h1 className="v-head__title" style={{ "--chars": 7 } as React.CSSProperties}><span className="line"><span>Journal</span></span><sup className="v-head__count">{articles.length}</sup></h1>
            {pageText.journalIntro && <p className="v-head__intro">{pageText.journalIntro}</p>}
          </header>

          {lead && (
            <Reveal as="article" className="j-lead">
              <Link href={`/journal/${lead.slug}`} className="j-lead__link" data-cursor="Read">
                <span className="j-lead__media"><Image src={lead.image} alt="" placeholder="blur" priority sizes="(max-width: 760px) 100vw, 58vw" /></span>
                <span className="j-lead__text">
                  <span className="article__meta"><span className="cs-kicker__n">Latest</span> {lead.category} / {lead.date}</span>
                  <span className="j-lead__title">{lead.title}</span>
                  {lead.dek && <span className="j-lead__dek">{lead.dek}</span>}
                  <span className="link-line">Read the article</span>
                </span>
              </Link>
            </Reveal>
          )}

          {rest.length > 0 && (
            <section className="wk-section" aria-labelledby="j-more">
              <p className="kicker"><span id="j-more">Earlier</span><span>{String(rest.length).padStart(2, "0")}</span></p>
              <div className="j-grid">
                {rest.map((a, i) => <ArticleCard key={a.slug} {...a} wide delay={(i % 2) * 90} />)}
              </div>
            </section>
          )}
        </div>
      </div>
      <Cta />
    </>
  );
}
