import { assetPath } from "@/content/site";
import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Animal, Paw } from '@/components/animals/Animal';
import { projects, projectNumber, projectPath, type Project } from '@/content/projects';
import './rooms.css';

const doorwayProfile: Record<Project['profile'], string> = {
  arch: 'M13 304V58C13 32 34 13 60 13H360C386 13 407 32 407 58V304',
  gable: 'M13 304V49L48 13H372L407 49V304',
  round: 'M13 304V97C13 51 49 13 95 13H325C371 13 407 51 407 97V304',
  workshop: 'M13 304V13H407V304M16 26H404M16 292H404',
  double: 'M13 304V19H407V304M19 304V13H401V304',
  attic: 'M13 304V13H407V304M13 13L39 40M407 13L381 40',
};

function DoorFrame({ profile }: { profile: Project['profile'] }) {
  return (
    <svg className="room-frame" viewBox="0 0 420 316" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <path d={doorwayProfile[profile]} vectorEffect="non-scaling-stroke" />
      <path d="M13 304h394M28 316h364" vectorEffect="non-scaling-stroke" />
      <path d="M8 79h9m-9 162h9m386-162h9m-9 162h9" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function RoomArrow() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
      <path d="M5 18 18 5M8 5h10v10" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function RoomsSection() {
  return (
    <section id="rooms" className="rooms-section" data-theme="light" aria-labelledby="rooms-heading">
      <div className="rooms-shell">
        <div className="rooms-index"><span>02 /</span> THE ROOMS <span className="rooms-index-line" /></div>
        <div className="rooms-intro" data-reveal>
          <h2 id="rooms-heading">Every idea<br />deserves a home<span>.</span></h2>
          <div className="rooms-intro-copy">
            <p>Take a walk through the shelter. Behind every door is a different creative story.</p>
            <span className="rooms-hand">Come on in <svg viewBox="0 0 29 23" fill="none" aria-hidden="true"><path d="M2 3c10-2 20 5 23 16m-8-2 9 4 1-9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
          </div>
        </div>
        <ol className="rooms-grid">
          {projects.map((project, index) => (
            <li key={project.slug} data-reveal>
              <Link
                href={projectPath(project.slug)}
                className="room-link"
                data-room-link
                style={{ '--room-paper': project.palette[0].hex, '--room-ink': project.palette[1].hex } as CSSProperties}
              >
                <div className="room-prelude">
                  <span><span className="room-number">{projectNumber(index)}</span> / {project.room}</span>
                  {project.sample && <span className="room-sample">Concept</span>}
                </div>
                <div className="room-visual" data-door={project.profile}>
                  <Image
                    className="room-cover"
                    src={assetPath(project.cover.src)}
                    alt=""
                    fill
                    sizes="(min-width: 1400px) 420px, (min-width: 1060px) 30vw, (min-width: 640px) 44vw, 92vw"
                  />
                  <span className="room-door-leaf" aria-hidden="true" />
                  <DoorFrame profile={project.profile} />
                  <span className="room-animal" aria-hidden="true"><Animal species={project.animal} behavior="peeking" /></span>
                  <span className="room-annotation" aria-hidden="true">{project.annotation}</span>
                </div>
                <div className="room-info">
                  <div>
                    <p className="room-category">{project.category}</p>
                    <h3>{project.title}</h3>
                  </div>
                  <span className="room-arrow"><RoomArrow /></span>
                </div>
                <p className="room-description">{project.description}</p>
                <span className="room-open-label">View project <RoomArrow /></span>
              </Link>
            </li>
          ))}
        </ol>
        {projects.some((project) => project.sample) && <p className="rooms-caption"><Paw /> Rooms marked “Concept” contain sample work.</p>}
      </div>
    </section>
  );
}

export default RoomsSection;
