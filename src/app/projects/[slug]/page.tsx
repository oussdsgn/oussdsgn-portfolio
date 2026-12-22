import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudyBlocks } from "@/components/CaseStudyMedia";
import { Copy, isTodo } from "@/components/Placeholder";
import { showDrafts } from "@/data/env";
import { Reveal } from "@/components/Reveal";
import { Cta } from "@/components/Cta";
import { Arrow } from "@/components/Logo";
import { getProject, projects, selectedWorks, type ProjectBlock } from "@/data/site";

type Params = { params: Promise<{ slug: string }> };

/** On the live site, unfilled TODO details never reach the browser, not even in the page data. */
const visibleBlocks = (blocks: ProjectBlock[]): ProjectBlock[] =>
  showDrafts
    ? blocks
    : blocks.flatMap<ProjectBlock>((b) => {
        if (b.type === "placeholder") return [];
        if (b.type === "specs") {
          const items = b.items.filter((it) => !isTodo(it.value));
          return items.length ? [{ ...b, items }] : [];
        }
        if (b.type === "text") return [{ ...b, paragraphs: b.paragraphs.filter((p) => !isTodo(p)) }];
        return [b];
      });

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const description = project.info?.[0] ?? `${project.title}: ${project.tags.join(", ")}`;
  const cover = project.cover ?? project.image;
  return {
    title: project.title,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: `${project.title} · Oussama Aba`, description, type: "article", url: `/projects/${project.slug}`, images: [{ url: cover.src, width: cover.width, height: cover.height }] },
    twitter: { card: "summary_large_image" },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.indexOf(project);
  const next = projects[(i + 1) % projects.length];
  const services = project.services ?? project.tags;
  const featuredN = selectedWorks.findIndex((p) => p.slug === project.slug) + 1;
  const show = (t?: string) => !!t && (showDrafts || !isTodo(t));
  const [lede, ...moreInfo] = project.info ?? [];

  return (
    <>
      <article className="page-top case-study">
        <div className="container">
          <Link className="cs-back" href="/projects"><Arrow className="cs-back__arrow" /> All work</Link>
          {project.draft && (
            <p className="cs-draft" role="note">Draft: placeholder content. This page is hidden on the live site until the real content is added.</p>
          )}
          <header className="cs-head">
            <p className="cs-kicker">
              {featuredN > 0 && <span className="cs-kicker__n">{String(featuredN).padStart(2, "0")}</span>}
              {[project.tags.join(", "), show(project.year) ? project.year : null].filter(Boolean).join(" · ")}
            </p>
            <h1 className="cs-title"><span className="line"><span>{project.title}</span></span></h1>
          </header>
        </div>

        <div className="cs-cover">
          <Image src={project.cover ?? project.image} alt={`${project.title} cover`} placeholder="blur" priority sizes="100vw" />
        </div>

        <div className="container">
          <section className="cs-intro">
            {lede && (
              <Reveal className="cs-intro__text">
                <p className="cs-lede">{lede}</p>
                {moreInfo.map((p) => <Copy key={p} text={p} />)}
              </Reveal>
            )}
            <Reveal as="dl" className="cs-facts" delay={80}>
              <div><dt>Client</dt><dd>{project.title}</dd></div>
              <div><dt>Services</dt><dd>{services.join(", ")}</dd></div>
              {show(project.role) && <div><dt>My role</dt><dd className={isTodo(project.role!) ? "is-todo" : undefined}>{project.role}</dd></div>}
              {project.deliverables && <div><dt>Deliverables</dt><dd><ul>{project.deliverables.map((d) => <li key={d}>{d}</li>)}</ul></dd></div>}
              {show(project.year) && <div><dt>Year</dt><dd className={isTodo(project.year!) ? "is-todo" : undefined}>{project.year}</dd></div>}
              {project.link && (
                <div><dt>More</dt><dd><a className="link-line" href={project.link.href} target="_blank" rel="noopener noreferrer">{project.link.label} ↗</a></dd></div>
              )}
            </Reveal>
          </section>
        </div>

        <div className="container">
          {project.blocks && <CaseStudyBlocks blocks={visibleBlocks(project.blocks)} title={project.title} />}

          <nav className="cs-next" aria-label="Next project">
            <Link href={`/projects/${next.slug}`} data-cursor="Next">
              <span className="cs-next__kicker">Next project</span>
              <span className="cs-next__title">{next.title}</span>
              <span className="cs-next__media">
                <Image src={next.cover ?? next.image} alt="" placeholder="blur" sizes="(max-width: 760px) 100vw, 50vw" />
              </span>
              <Arrow className="cs-next__arrow" />
            </Link>
          </nav>
        </div>
      </article>
      <Cta />
    </>
  );
}
