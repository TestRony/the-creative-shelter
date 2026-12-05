import Link from "next/link";
import { site } from "@/content/site";
import { Animal } from "@/components/animals/Animal";
import { MotionSettings } from "@/components/animals/MotionProvider";
import { Arrow, ShelterMark } from "./Icons";

export function Footer() {
  const year = new Date().getUTCFullYear();

  return (
    <footer id="footer" className="site-footer" data-theme="orange">
      <div className="container">
        <div className="footer-top">
          <Link className="footer-home" href="/" aria-label={`${site.name} home`}><ShelterMark /><span>{site.name}</span></Link>
          <Link className="footer-back" href="#main-content">Back to top <Arrow direction="up" /></Link>
        </div>
        <div className="footer-main">
          <p className="footer-line">The shelter’s closed<br />for the night.</p>
          <div className="footer-pets">
            <Animal species="rabbit" behavior="sleeping" interactive />
            <Animal species="cat" behavior="sleeping" interactive />
            <Animal species="dog" behavior="sleeping" interactive />
          </div>
        </div>
        <div className="footer-bottom">
          <small>© {year} {site.name}</small>
          {site.contact.socials.length > 0 && <nav aria-label="Social media">{site.contact.socials.map(({ label, href }) => <a key={label} href={href}>{label} <Arrow direction="diagonal" /></a>)}</nav>}
          <MotionSettings />
        </div>
      </div>
    </footer>
  );
}
