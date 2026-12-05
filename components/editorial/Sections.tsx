import Image from "next/image";
import type { ReactNode } from "react";
import { Animal, Paw } from "@/components/animals/Animal";
import { about, experience, services, tools } from "@/content/editorial";
import { assetPath, site } from "@/content/site";
import "./editorial.css";

export function AboutSection() {
  const { name, portrait, portraitAlt, resume } = site.designer;

  return (
    <section className="editorial-section editorial-dark about-section" id="about" aria-labelledby="heading-about" data-theme="dark">
      <div className="editorial-shell about-layout">
        <div className="about-story" data-reveal>
          <p className="editorial-kicker"><span>01</span> Meet the human</p>
          <h2 className="editorial-heading" id="heading-about">
            Every shelter<br className="about-break" /> needs a <em>human.</em>
          </h2>
          <p className="about-hello">Hi, I&rsquo;m {name}.</p>
          <p>{about.introduction}</p>
          <p>{about.philosophy}</p>
          <ul className="about-interests" aria-label="Creative interests">
            {about.interests.map((interest) => <li key={interest}>{interest}</li>)}
          </ul>
          <a
            className="editorial-download"
            href={assetPath(resume || about.resumeTemplate)}
            download
          >
            {resume ? "Download résumé" : "Download résumé template"}
            <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
              <path d="M10 2.5v10m-4-4 4 4 4-4M3.5 13.5V17h13v-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        <div className="about-visual" data-reveal>
          <div className="about-peeker" aria-hidden="true">
            <Animal species="cat" behavior="peeking" />
          </div>
          <figure className="about-portrait">
            <div className="about-image">
              <Image
                src={assetPath(portrait || about.portraitPlaceholder)}
                width={640}
                height={660}
                alt={portrait ? (portraitAlt || `Portrait of ${name}`) : about.portraitPlaceholderAlt}
                unoptimized
              />
            </div>
            <figcaption>
              <span>{portrait ? "The human behind the shelter" : "Illustrated portrait placeholder"}</span>
              <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true"><path d="M8 1v14M1 8h14M3 3l10 10m0-10L3 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
            </figcaption>
          </figure>
          <div className="about-supervisor">
            <Animal species="cat" behavior="sleeping" interactive />
            <p>Supervised by imaginary cats.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

type PropName = (typeof services)[number]["prop"];

const stationDetails: Record<PropName, ReactNode> = {
  swatches: <><rect x="7" y="7" width="12" height="24" rx="2" transform="rotate(-16 7 7)" /><path d="m17 10 12 2-4 23-12-2m5-18 8 2m-9 3 8 2m-9 3 8 2" /></>,
  mark: <><path d="M7 24 20 8l13 16-13 8L7 24Z" /><path d="M14 23h12M20 9v23" /></>,
  screen: <><rect x="6" y="7" width="28" height="24" rx="2" /><path d="M6 13h28M10 10h1m3 0h1m-3 15 5-6 5 4 4-5 4 7H12Z" /></>,
  box: <><path d="m5 13 15-8 15 8v15l-15 8-15-8V13Z" /><path d="m5 13 15 8 15-8m-15 8v15m-8-27 16 8v6" /></>,
  book: <><path d="M20 31c-5-3-9-4-15-2V9c6-2 10-1 15 2 5-3 9-4 15-2v20c-6-2-10-1-15 2Zm0 0V11M9 15c2-.5 5 0 7 1m-7 4c2-.5 5 0 7 1m15-6c-2-.5-5 0-7 1m7 4c-2-.5-5 0-7 1" /></>,
  pencil: <><path d="m9 23 16-16a3 3 0 0 1 4 0l4 4a3 3 0 0 1 0 4L17 31l-12 4 4-12Z" /><path d="m10 23 7 8m4-20 8 8M6 31l4 3" /></>,
  poster: <><path d="M8 4h24v32H8zM12 9h16v12H12zm0 17h16m-16 4h10" /><path d="m16 16 3-4 5 6" /></>,
  type: <><path d="M13 33h14m-7 0V9M8 14V9h24v5" /><path d="M8 6h24M8 4v4m24-4v4" /></>,
  spark: <><path d="M20 5c0 9 6 15 15 15-9 0-15 6-15 15 0-9-6-15-15-15 9 0 15-6 15-15Z" /><path d="M31 5v9m-4.5-4.5h9M9 27v8m-4-4h8" /></>,
};

function StationProp({ name }: { name: PropName }) {
  return (
    <svg className="station-prop" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {stationDetails[name]}
    </svg>
  );
}

export function ServicesSection() {
  return (
    <section className="editorial-section editorial-dark services-section" id="services" aria-labelledby="heading-services" data-theme="dark">
      <div className="editorial-shell">
        <header className="services-header" data-reveal>
          <div>
            <p className="editorial-kicker"><span>03</span> The care centre</p>
            <h2 className="editorial-heading" id="heading-services">Good ideas need<br /> a little <em>care.</em></h2>
          </div>
          <p className="services-aside">From a single wordmark to a complete visual system.</p>
        </header>

        <ul className="services-grid" aria-label="Design services" data-reveal>
          {services.map((service) => (
            <li className="care-station" key={service.name}>
              <div className="station-illustration" aria-hidden="true">
                <Animal species={service.animal} behavior="curious" />
                <StationProp name={service.prop} />
              </div>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <ul className="station-deliverables" aria-label="Deliverables">
                {service.deliverables.map((deliverable) => <li key={deliverable}>{deliverable}</li>)}
              </ul>
            </li>
          ))}
        </ul>

        <div className="services-tools" data-reveal>
          <h3>Tools of the trade</h3>
          <ul>{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section className="editorial-section experience-section" id="experience" aria-labelledby="heading-experience" data-theme="light">
      <div className="editorial-shell">
        <header className="experience-header" data-reveal>
          <div>
            <p className="editorial-kicker"><span>04</span> The shelter&rsquo;s story</p>
            <h2 className="editorial-heading" id="heading-experience">The journey <em>so far.</em></h2>
          </div>
          <div className="experience-character" aria-hidden="true">
            <div className="experience-character-trail">
              <Paw />
              <Paw />
              <Paw />
            </div>
            <Animal species="dog" behavior="walking" />
          </div>
        </header>

        <ol className="experience-timeline">
          {experience.map((entry) => (
            <li className="experience-entry" key={`${entry.organisation}-${entry.title}`} data-reveal>
              <div className="experience-marker" aria-hidden="true">
                <Paw className="experience-paw-primary" />
                <Paw className="experience-paw-secondary" />
              </div>
              <div className="experience-date">
                {entry.placeholder && <span className="experience-placeholder">Editable placeholder</span>}
                <p>{entry.period}</p>
              </div>
              <div className="experience-role">
                <p>{entry.organisation}</p>
                <h3>{entry.title}</h3>
              </div>
              <div className="experience-details">
                <p>{entry.responsibilities}</p>
                <p><strong>Selected achievement</strong><br />{entry.achievement}</p>
                {entry.projects.length > 0 && (
                  <ul className="experience-projects" aria-label="Relevant projects">
                    {entry.projects.map(({ title, href }) => (
                      <li key={href}><a href={href}>{title} <span aria-hidden="true">↗</span></a></li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
