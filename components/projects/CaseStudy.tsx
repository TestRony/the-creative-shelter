import { assetPath } from "@/content/site";
import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { projectNumber, projectPath, projects, type Project } from '@/content/projects';
import './case-study.css';

const compositions: Record<Project['profile'], ReactNode> = {
  arch: <><path d="M125 13c0 44 34 77 81 77-47 0-81 33-81 77 0-44-34-77-81-77 47 0 81-33 81-77Z" fill="currentColor"/><circle cx="125" cy="90" r="64"/><path d="M28 90h194M125 7v166" /></>,
  gable: <><path d="M14 98h19l14-35 19 72 20-83 22 61 18-43 21 47 21-56 14 35h54" strokeWidth="7" strokeLinejoin="round"/><path d="M14 50h222M14 138h222M38 31v121m43-121v121m44-121v121m44-121v121m43-121v121" strokeDasharray="3 5" /></>,
  round: <><path d="M103 55c-50-25-80 6-74 42 7 46 53 64 74 36 28 26 68 3 74-39 6-35-26-66-74-39Z" fill="currentColor"/><path d="M103 55c-4-24-14-30-25-34m25 31c17-28 34-34 53-26-12 15-26 24-53 26Z" strokeWidth="5"/><path d="M190 59c23-12 37 7 32 30-4 23-21 35-37 27m7 23c30 0 52-25 52-54" strokeDasharray="2 5" /></>,
  workshop: <><path d="M124 96c-12-43-44-67-95-58 6 40 35 59 63 64-22 12-22 30-23 45 27-5 47-22 57-48 11 26 29 43 56 48 0-15 0-33-22-45 29-5 56-24 62-64-50-9-83 15-96 58Z" fill="currentColor"/><path d="M124 78c-6-21-19-39-40-47m42 47c6-21 19-39 40-47" strokeWidth="2"/><path d="M25 118c-6 12-10 25-8 41m212-42c7 13 9 27 8 42" strokeDasharray="3 6" /></>,
  double: <><path d="M34 25h89v34H72v34h51v63H34Zm99 0h83v65h-50v66h-33Z" fill="currentColor"/><path d="M24 14h202v152H24V14Zm0 76h202M126 14v152" strokeDasharray="3 4"/></>,
  attic: <><path d="M66 126c24 4 37 18 53 18 34 0 48-35 28-48-17-11-55-1-57-28-2-26 35-41 66-22m-74 94c24 4 37 18 53 18 34 0 48-35 28-48-17-11-55-1-57-28-2-26 35-41 66-22M50 112c24 4 37 18 53 18 34 0 48-35 28-48-17-11-55-1-57-28-2-26 35-41 66-22" strokeWidth="4" strokeLinecap="round"/><path d="m25 71 41-41m126 126 41-41" strokeDasharray="3 5"/></>,
};

function Moodboard({ project }: { project: Project }) {
  return (
    <section className="case-mood case-shell" aria-labelledby="case-mood-heading">
      <div className="case-block-head">
        <p className="case-kicker">02 / Direction</p>
        <h2 id="case-mood-heading">Moodboard.</h2>
      </div>
      <div className="case-mood-grid" data-reveal>
        <figure className="case-mood-specimen">
          <div className="case-mood-type"><span className="case-kicker">Type exploration</span><span>{project.typography.specimen}</span></div>
          <figcaption>{project.typography.direction}</figcaption>
        </figure>
        <figure className="case-mood-motif">
          <div className="case-study-motif">
            <span className="case-kicker">Graphic study 01</span>
            <svg viewBox="0 0 250 180" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">{compositions[project.profile]}</svg>
          </div>
          <figcaption><span className="case-kicker">Visual references</span><ul>{project.references.map((reference) => <li key={reference}>{reference}</li>)}</ul></figcaption>
        </figure>
      </div>
      <h3 className="case-kicker case-palette-heading">Colour exploration</h3>
      <ul className="case-palette">
        {project.palette.map((colour) => (
          <li key={colour.name}>
            <span className="case-swatch" style={{ backgroundColor: colour.hex }} aria-hidden="true" />
            <span><strong>{colour.name}</strong><small>{colour.hex}</small></span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CaseStudy({ project }: { project: Project }) {
  const index = projects.indexOf(project);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const hero = project.heroImage;

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="case-study"
      data-theme="light"
      style={{
        '--case-paper': project.palette[0].hex,
        '--case-ink': project.palette[1].hex,
        '--case-tint': project.palette[2].hex,
      } as CSSProperties}
    >
      <header className="case-shell case-header">
        <div className="case-topline case-kicker">
          <Link href="/#rooms" className="case-back"><span aria-hidden="true">←</span> Back to the shelter</Link>
          <span>Room {projectNumber(index)} / {project.room}</span>
        </div>
        <p className="case-kicker case-category">{project.category}{project.sample ? ' / Sample concept' : ''}</p>
        <h1>{project.title}<span>.</span></h1>
        <p className="case-deck">{project.description}</p>
        <dl className="case-specs">
          <div><dt>Client / brand</dt><dd>{project.client}</dd></div>
          <div><dt>Year</dt><dd>{project.year}</dd></div>
          <div><dt>Role</dt><dd>{project.role}</dd></div>
        </dl>
      </header>
      <figure className="case-cover case-shell">
        <div className="case-cover-image" style={hero && { aspectRatio: `${hero.width} / ${hero.height}` }}>
          <Image src={assetPath(hero?.src ?? project.cover.src)} alt={hero?.alt ?? project.cover.alt} fill sizes="(min-width: 1480px) 1320px, 90vw" loading="eager" fetchPriority="high" />
        </div>
        <figcaption className="case-kicker">{project.title} / {project.sample ? 'Concept mockup' : 'Project artwork'}</figcaption>
      </figure>
      <section className="case-story case-shell" aria-labelledby="case-overview-heading">
        <div className="case-block-head">
          <p className="case-kicker">01 / The brief</p>
          <h2 id="case-overview-heading">The idea.</h2>
        </div>
        <div>
          <p className="case-overview">{project.overview}</p>
          <dl className="case-brief">
            <div><dt>Creative brief</dt><dd>{project.brief}</dd></div>
            <div><dt>Design challenge</dt><dd>{project.challenge}</dd></div>
            <div><dt>Creative concept</dt><dd>{project.concept}</dd></div>
          </dl>
        </div>
      </section>
      <Moodboard project={project} />
      <section className="case-process" aria-labelledby="case-process-heading" data-theme="dark">
        <div className="case-shell">
          <div className="case-block-head">
            <p className="case-kicker">03 / Working notes</p>
            <h2 id="case-process-heading">Design process.</h2>
          </div>
          <ol className="case-process-grid" data-reveal>
            {project.process.map((step, stepIndex) => (
              <li key={step.title}>
                <span className="case-kicker">{projectNumber(stepIndex)} /</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="case-final case-shell" aria-labelledby="case-final-heading">
        <div className="case-final-copy">
          <div className="case-block-head">
            <p className="case-kicker">04 / The artwork</p>
            <h2 id="case-final-heading">Final deliverables.</h2>
          </div>
          <ul className="case-deliverables">{project.deliverables.map((deliverable) => <li key={deliverable}>{deliverable}</li>)}</ul>
        </div>
        {project.detailImage && (
          <figure className="case-detail" data-reveal>
            <div className="case-detail-image">
              <Image src={assetPath(project.detailImage.src)} alt={project.detailImage.alt} fill sizes="(min-width: 1420px) 1260px, 90vw" />
            </div>
            <figcaption className="case-kicker">{project.title} / Design system in use</figcaption>
          </figure>
        )}
        {project.outcome && <div className="case-outcome"><h3>Outcome</h3><p>{project.outcome}</p></div>}
      </section>
      <nav className="case-paths case-shell" aria-label="More shelter rooms">
        <Link href={projectPath(previous.slug)} data-room-link>
          <span className="case-kicker"><span aria-hidden="true">←</span> Previous room</span>
          <strong>{previous.title}</strong>
        </Link>
        <Link href={projectPath(next.slug)} data-room-link>
          <span className="case-kicker">Next room <span aria-hidden="true">→</span></span>
          <strong>{next.title}</strong>
        </Link>
      </nav>
      <div className="case-shell case-exit"><Link href="/#rooms" className="case-back case-kicker"><span aria-hidden="true">←</span> Back to the shelter</Link></div>
    </main>
  );
}
