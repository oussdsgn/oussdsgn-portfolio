import Image from "next/image";
import { Reveal } from "./Reveal";
import { apps } from "@/data/site";

/** "Ongoing projects": apps in progress, each on a coloured tile with a phone screenshot (or its icon). */
export function OngoingApps() {
  if (!apps.length) return null;
  return (
    <section id="apps" className="more apps" aria-labelledby="apps-title">
      <div className="more__head">
        <h2 id="apps-title" className="more__title">Ongoing projects</h2>
        <p className="more__note">Apps I design and build myself, from the first sketch to the code.</p>
      </div>
      <div className="apps__grid">
        {apps.map((a, i) => {
          const status = (
            <div className={`app__status${a.thumbnail ? " app__status--below" : ""}`}>
              <span className={a.live ? "is-live" : undefined}>{a.status}</span>
              {a.platforms && <span>{a.platforms}</span>}
            </div>
          );
          return (
          <Reveal key={a.name} delay={(i % 3) * 90} className="app">
            <div className={`app__tile${a.thumbnail ? " app__tile--thumb" : ""}`} style={a.thumbnail ? undefined : { background: a.background }}>
              {!a.thumbnail && status}
              {a.thumbnail ? (
                <Image className="app__thumb" src={a.thumbnail} alt={`${a.name} on a phone`} placeholder="blur" sizes="(max-width: 760px) 100vw, 33vw" />
              ) : a.screen ? (
                <div className="app__phone">
                  <Image src={a.screen} alt={`${a.name} on a phone`} placeholder="blur" sizes="(max-width: 760px) 45vw, 16vw" />
                </div>
              ) : a.icon ? (
                <Image className="app__icon" src={a.icon} alt={`${a.name} app icon`} placeholder="blur" sizes="(max-width: 760px) 40vw, 12vw" />
              ) : null}
            </div>
            {a.thumbnail && status}
            <h3 className="app__name">{a.name}</h3>
            {a.description && <p className="app__text">{a.description}</p>}
            {a.stack && <p className="app__stack">{a.stack}</p>}
            <div className="app__links">
              {a.links.length ? (
                a.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label} <span aria-hidden="true">↗</span>
                  </a>
                ))
              ) : (
                <span className="app__soon">Coming soon</span>
              )}
            </div>
          </Reveal>
          );
        })}
      </div>
    </section>
  );
}
