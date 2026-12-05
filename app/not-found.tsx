import Link from "next/link";
import { Animal } from "@/components/animals/Animal";
import "./not-found.css";

export default function NotFound() {
  return (
    <main className="lost-room" id="main-content" data-theme="light" tabIndex={-1}>
      <div className="lost-room__interior">
        <div className="lost-room__copy">
          <p className="lost-room__label">404 / A WRONG TURN</p>
          <h1>Oops! This little cat wandered into the wrong room.</h1>
          <Link className="lost-room__back" href="/">
            Take me back to the shelter
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M19.5 12h-15m0 0 6-6m-6 6 6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        <div className="lost-room__art" aria-hidden="true">
          <svg className="lost-room__map" viewBox="0 0 450 370" fill="none">
            <path d="M27 309h394M89 337h277M225 34v279M68 68h314" stroke="currentColor" strokeOpacity=".16" strokeDasharray="2 5" />
            <path d="M82 288c-26-35 15-53 59-41 29 8 23 32 1 38-34 9-55-28-28-64 21-28 54-45 78-47" stroke="currentColor" strokeWidth="1.6" strokeDasharray="1 8" strokeLinecap="round" />
            <path d="M271 154h98v156h-98z" fill="#e8dccb" stroke="currentColor" strokeWidth="2" />
            <path d="M272 154l-42 21v155l42-20z" fill="#ff7a30" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <path d="M357 165v144M271 165h86M230 212l42-18M230 293l42-18" stroke="currentColor" strokeWidth="1.4" />
            <path d="M247 250v9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M303 128c15-13 35-12 54-8m-10-10 12 10-15 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M108 117v23m-11-12h22m265 120v19m-9-10h18M178 298v17m-8-9h16" stroke="#ff7a30" strokeWidth="1.7" strokeLinecap="round" />
            <path d="M289 308c20 8 46 8 63 0" stroke="currentColor" strokeOpacity=".18" strokeWidth="5" strokeLinecap="round" />
          </svg>
          <span className="lost-room__note">Where am I?</span>
          <span className="lost-room__animal">
            <Animal species="cat" behavior="curious" />
          </span>
        </div>
      </div>
    </main>
  );
}
