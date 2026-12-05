import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { Paw } from "@/components/animals/Animal";
import { Arrow } from "./Icons";
import { ShelterIllustration } from "./ShelterIllustration";

export function Hero() {
  return (
    <section className="hero" id="home" data-theme="light" aria-labelledby="hero-heading">
      <div className="hero-inner container">
        <div className="hero-overline">
          <span className="hero-index"><span aria-hidden="true" /> An independent design portfolio</span>
          <a className="hero-issue" href="#rooms">{String(projects.length).padStart(2, "0")} project rooms <Paw /></a>
        </div>
        <div className="hero-grid">
          <div className="hero-copy">
            <h1 id="hero-heading">
              {site.hero.headline.map((line, index) => <span className="hero-line" key={line}><span className={index === 1 ? "hero-accent" : undefined}>{line}</span></span>)}
            </h1>
            <div className="hero-details">
              <p>{site.hero.intro}</p>
              <div className="hero-actions">
                <a className="button button-orange" href="#rooms">Explore the Shelter <Arrow direction="diagonal" /></a>
                <a className="text-link" href="#about">Meet the Human <Arrow direction="down" /></a>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-visual-lines" aria-hidden="true" />
            <div className="hero-note" aria-hidden="true">
              <span>{site.hero.annotation}</span>
              <svg viewBox="0 0 67 60" width="56" height="50" fill="none"><path d="M61 3C42 2 42 32 14 40m1-9L4 43l15 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <ShelterIllustration />
          </div>
        </div>
        <div className="hero-bottom">
          <a className="hero-scroll" href="#about">
            <span className="hero-scroll-icon"><Paw /></span>
            Scroll to explore
          </a>
          <span className="hero-bottom-tag">{site.tagline}</span>
        </div>
      </div>
    </section>
  );
}
