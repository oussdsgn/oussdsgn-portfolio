"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { archive, projects, selectedWorks, webProjects, workCategories, type Project } from "@/data/site";
import { ArchivePieces } from "./Archive";
import { Reveal } from "./Reveal";
import { Arrow } from "./Logo";

const ALL = "All";
const two = (n: number) => String(n).padStart(2, "0");
const year = (p: Project) => (p.year && !p.year.startsWith("TODO") ? p.year : "");

/** One project: its image, then number, title, discipline and year on one line. */
function Card({ p, n, sizes, priority }: { p: Project; n: number; sizes: string; priority?: boolean }) {
  return (
    <Link className="wk" href={`/projects/${p.slug}`} data-cursor="View">
      <span className="wk__media">
        <Image src={p.cover ?? p.image} alt="" placeholder="blur" sizes={sizes} priority={priority} />
      </span>
      <span className="wk__meta">
        <span className="wk__n">{two(n)}</span>
        <span className="wk__title">{p.title}</span>
        <span className="wk__tag">{[p.tags[0], year(p)].filter(Boolean).join(" · ")}</span>
      </span>
    </Link>
  );
}

/**
 * Work page.
 * All: featured projects (the home page's selection, composed in pairs), then the
 * rest of the projects, then the archive of extra pieces by discipline.
 * A discipline: its projects in a grid, then its extra pieces.
 */
export function WorkExplorer() {
  const [active, setActive] = useState(ALL);

  // remember the category in the URL (?c=Packaging) so it can be shared
  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("c");
    if (c && workCategories.some((k) => k.label === c)) setActive(c);
  }, []);
  const choose = (label: string) => {
    setActive(label);
    const url = new URL(window.location.href);
    if (label === ALL) url.searchParams.delete("c");
    else url.searchParams.set("c", label);
    window.history.replaceState(null, "", url);
  };

  const cat = workCategories.find((k) => k.label === active);
  const group = cat ? archive.find((g) => g.title === cat.archive) : undefined;
  const pieces = (g?: (typeof archive)[number]) => (g ? (g.kind === "web" ? webProjects.length : g.mocks?.length ?? g.items.length) : 0);
  const count = (k: (typeof workCategories)[number]) =>
    projects.filter((p) => p.tags.some((t) => k.tags.includes(t))).length + pieces(archive.find((g) => g.title === k.archive));

  const featuredSlugs = new Set(selectedWorks.map((p) => p.slug));
  const others = projects.filter((p) => !featuredSlugs.has(p.slug));
  const shown = cat ? projects.filter((p) => p.tags.some((t) => cat.tags.includes(t))) : [];
  const pairs: Project[][] = [];
  for (let i = 0; i < selectedWorks.length; i += 2) pairs.push(selectedWorks.slice(i, i + 2));
  const archiveCats = workCategories.filter((k) => k.archive && pieces(archive.find((g) => g.title === k.archive)) > 0);

  return (
    <>
      <div className="tabs" role="group" aria-label="Filter work">
        <button className="tab" aria-pressed={active === ALL} onClick={() => choose(ALL)}>
          All<sup>{projects.length}</sup>
        </button>
        {workCategories.filter((k) => count(k) > 0).map((k) => (
          <button key={k.label} className="tab" aria-pressed={active === k.label} onClick={() => choose(k.label)}>
            {k.label}<sup>{count(k)}</sup>
          </button>
        ))}
      </div>

      {!cat && (
        <>
          <section aria-labelledby="wk-featured">
            <p className="kicker"><span id="wk-featured">Featured</span><span>{two(selectedWorks.length)}</span></p>
            {pairs.map((pair, r) => (
              <div key={r} className={`wk-pair wk-pair--${r % 2 ? "b" : "a"}`}>
                {pair.map((p, i) =>
                  r === 0 ? (
                    <div key={p.slug}><Card p={p} n={i + 1} priority sizes="(max-width: 760px) 100vw, 58vw" /></div>
                  ) : (
                    <Reveal key={p.slug} delay={i * 90}>
                      <Card p={p} n={r * 2 + i + 1} sizes="(max-width: 760px) 100vw, 58vw" />
                    </Reveal>
                  )
                )}
              </div>
            ))}
          </section>

          {others.length > 0 && (
            <section className="wk-section" aria-labelledby="wk-more">
              <p className="kicker"><span id="wk-more">More projects</span><span>{two(others.length)}</span></p>
              <div className="wk-grid">
                {others.map((p, i) => (
                  <Reveal key={p.slug} delay={(i % 3) * 70}>
                    <Card p={p} n={selectedWorks.length + i + 1} sizes="(max-width: 760px) 100vw, 31vw" />
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {archiveCats.length > 0 && (
            <section className="wk-section" aria-labelledby="wk-archive">
              <p className="kicker"><span id="wk-archive">Archive</span><span>Logos, posts, posters, mockups and websites</span></p>
              <ul className="index">
                {archiveCats.map((k, i) => (
                  <li key={k.label}>
                    <button className="index__row" onClick={() => { choose(k.label); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
                      <span className="index__n">{two(i + 1)}</span>
                      <span className="index__title">{k.archive}</span>
                      <span className="index__tag">{pieces(archive.find((g) => g.title === k.archive))} pieces</span>
                      <span className="index__year">View</span>
                      <Arrow className="index__arrow" />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}

      {cat && shown.length > 0 && (
        <div className="wk-grid" key={active}>
          {shown.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 70}>
              <Card p={p} n={i + 1} sizes="(max-width: 760px) 100vw, 31vw" />
            </Reveal>
          ))}
        </div>
      )}

      {group && (
        <section className="more" key={`more-${active}`} aria-labelledby="more-title">
          <div className="more__head">
            <h2 id="more-title" className="more__title">{shown.length ? `More ${cat!.label}` : cat!.label}</h2>
            <p className="more__note">Click any piece to see it full-size.</p>
          </div>
          <ArchivePieces group={group} />
        </section>
      )}
    </>
  );
}
