import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import { Cta } from "@/components/Cta";
import { about, clients, education, experience, explorations, site, testimonials } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `${site.fullName}, a multidisciplinary designer in ${site.city}: background, experience, education and tools.`,
};

const two = (n: number) => String(n).padStart(2, "0");

export default function AboutPage() {
  const current = experience.find((e) => /present/i.test(e.period) && e.company !== "Freelance");
  const quote = testimonials[0];

  return (
    <>
      {/* The portrait (its only appearance on the site) beside a first-person intro */}
      <section className="a-hero">
        <div className="container a-hero__grid">
          <Reveal className="a-hero__photo">
            <Image src={site.images.hero} alt={`Portrait of ${site.fullName}`} placeholder="blur" priority sizes="(max-width: 760px) 100vw, 45vw" quality={90} />
          </Reveal>
          <div className="a-hero__text">
            <p className="cs-kicker">About</p>
            <h1 className="a-hero__intro">{about.intro}</h1>
            <dl className="a-hero__facts">
              <div><dt>Based in</dt><dd>{site.city}</dd></div>
              {current && <div><dt>Currently</dt><dd>{current.role}, {current.company}</dd></div>}
              {about.languages.length > 0 && <div><dt>Languages</dt><dd>{about.languages.join(", ")}</dd></div>}
              <div><dt>Contact</dt><dd><a className="link-line" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            </dl>
          </div>
        </div>
      </section>

      {/* Story: background, how I work, where I'm heading */}
      {about.story.length > 0 && (
        <div className="container">
          {about.story.map((s, i) => (
            <section key={s.title} className="cs-row cs-text">
              <Reveal as="h2" className="cs-label"><span className="cs-label__n">{two(i + 1)}</span>{s.title}</Reveal>
              {s.text && <Reveal className="cs-copy" delay={80}><p>{s.text}</p></Reveal>}
            </section>
          ))}
        </div>
      )}

      {/* Experience */}
      <section className="a-sec" aria-labelledby="a-exp">
        <div className="container">
          <p className="kicker"><span id="a-exp">Experience</span><span>{experience.length} roles</span></p>
          <ol className="a-jobs">
            {experience.map((job) => (
              <Reveal as="li" key={job.company + job.role} className="a-job">
                <p className="a-job__period">{job.period}</p>
                <div className="a-job__head">
                  <h3 className="a-job__company">
                    {job.href ? <a href={job.href} target="_blank" rel="noopener noreferrer">{job.company} ↗</a> : job.company}
                  </h3>
                  <p className="a-job__role">{job.role}</p>
                </div>
                {job.points.length > 0 && <ul className="a-job__points">{job.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Education, tools, languages */}
      <section className="a-sec" aria-labelledby="a-edu">
        <div className="container">
          <p className="kicker"><span id="a-edu">Education and tools</span></p>
          <div className="a-cols">
            <div className="a-col a-col--wide">
              <h3 className="a-col__title">Education</h3>
              <ol className="a-edu">
                {education.map((e) => (
                  <li key={e.title}>
                    <span className="a-edu__period">{e.period}</span>
                    <span className="a-edu__title">{e.title}</span>
                    <span className="a-edu__school">{e.school}</span>
                    {e.note && <span className="a-edu__note">{e.note}</span>}
                  </li>
                ))}
              </ol>
            </div>
            <div className="a-col">
              <h3 className="a-col__title">Toolkit</h3>
              <ul className="a-list">{about.tools.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            <div className="a-col">
              <h3 className="a-col__title">AI and generative</h3>
              <ul className="a-list">{about.aiTools.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      {/* One real quote */}
      {quote && (
        <section className="a-sec">
          <div className="container">
            <Reveal as="figure" className="a-quote">
              <blockquote>“{quote.quote}”</blockquote>
              <figcaption><b>{quote.name}</b>{quote.role}</figcaption>
            </Reveal>
          </div>
        </section>
      )}

      {/* Clients */}
      {clients.length > 0 && (
        <section className="a-sec" aria-labelledby="a-clients">
          <div className="container">
            <p className="kicker"><span id="a-clients">Brands I’ve worked with</span><span>{clients.length}</span></p>
            <ul className="logos">
              {clients.map((c) => <li key={c.name}><Image src={c.image} alt={c.name} sizes="140px" /></li>)}
            </ul>
          </div>
        </section>
      )}

      {/* Personal image-making */}
      {explorations.length > 0 && (
        <section className="a-sec a-sec--last" aria-labelledby="a-explore">
          <div className="container">
            <p className="kicker"><span id="a-explore">Visual explorations</span><Link href="/experiments">All experiments <Arrow /></Link></p>
            <div className="a-explore">
              {explorations.map((img, i) => (
                <Reveal key={i} className="a-explore__item" delay={i * 70}>
                  <Image src={img} alt="" placeholder="blur" sizes="(max-width: 760px) 50vw, 20vw" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <Cta />
    </>
  );
}
