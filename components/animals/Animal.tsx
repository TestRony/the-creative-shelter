"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode, type SVGProps } from "react";
import "./animal.css";

export type AnimalSpecies = "cat" | "dog" | "rabbit" | "hamster" | "bird";
export type AnimalBehavior = "sleeping" | "peeking" | "walking" | "curious" | "celebrating";
export type AnimalState = "sleeping" | "curious" | "typing" | "excited" | "waiting" | "celebrating";

type AnimalProps = {
  species: AnimalSpecies;
  behavior?: AnimalBehavior;
  state?: AnimalState;
  interactive?: boolean;
  className?: string;
  label?: string;
};

let visibilityObserver: IntersectionObserver | undefined;

function observeAnimation(element: HTMLElement) {
  if (!("IntersectionObserver" in window)) {
    element.dataset.inView = "true";
    return () => { delete element.dataset.inView; };
  }
  visibilityObserver ??= new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      (target as HTMLElement).dataset.inView = String(isIntersecting);
    }
  }, { threshold: 0 });
  visibilityObserver.observe(element);
  return () => visibilityObserver?.unobserve(element);
}

export function Paw(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 26 26" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M13 12.2c2.5 0 3.7 2.3 5.6 3.7 2.1 1.4 2.8 3.6 1.6 5.3-1.6 2.1-4.3.5-7.2.5s-5.6 1.6-7.2-.5c-1.2-1.7-.5-3.9 1.6-5.3 1.9-1.4 3.1-3.7 5.6-3.7Z" />
      <ellipse cx="4.8" cy="11.4" rx="2.45" ry="3.25" transform="rotate(-30 4.8 11.4)" />
      <ellipse cx="9.8" cy="6.7" rx="2.35" ry="3.5" transform="rotate(-12 9.8 6.7)" />
      <ellipse cx="16.2" cy="6.7" rx="2.35" ry="3.5" transform="rotate(12 16.2 6.7)" />
      <ellipse cx="21.2" cy="11.4" rx="2.45" ry="3.25" transform="rotate(30 21.2 11.4)" />
    </svg>
  );
}

function Face({ bird = false }: { bird?: boolean }) {
  return (
    <g className="animal-expression" transform={bird ? "translate(83 42)" : "translate(41 49)"}>
      <g className="animal-eyes animal-eyes-sleep">
        {bird ? <path d="M-2 0q3 3 6 0" /> : <path d="M-14 0q3.5 3.5 7 0m14 0q3.5 3.5 7 0" />}
      </g>
      <g className="animal-eyes animal-eyes-open" fill="currentColor" stroke="none">
        {bird ? <ellipse cx="1" rx="1.8" ry="2.4" /> : <><ellipse cx="-10.6" rx="1.65" ry="2.3" /><ellipse cx="10.6" rx="1.65" ry="2.3" /></>}
      </g>
      <g className="animal-eyes animal-eyes-happy">
        {bird ? <path d="M-2 1q3-4 6 0" /> : <path d="M-14 1q3.5-5 7 0m14 0q3.5-5 7 0" />}
      </g>
      {!bird && <>
        <path className="animal-spot" stroke="none" d="M-18 5c-3-.4-4 2.3-1.1 3.3 3.3 1.1 5.1-2.8 1.1-3.3Zm36 0c3-.4 4 2.3 1.1 3.3-3.3 1.1-5.1-2.8-1.1-3.3Z" />
        <path d="M-2.4 4q2.4-1.1 4.8 0L0 6Z" fill="currentColor" strokeWidth="1" />
        <path d="M0 6v2m0 0q-2 3-4.2 0M0 8q2 3 4.2 0" strokeWidth="1.1" />
      </>}
    </g>
  );
}

function CatDrawing() {
  return <>
    <path className="animal-surface animal-tail" d="M82 65c18-1 27-7 26-17-.7-6-6-6-8-3-2 3 1 6-2 8-3 2-8 1-15 2Z" />
    <path className="animal-surface" d="M42 67c7-18 21-30 42-29 15 1 21 10 21 21 0 13-15 21-37 20-12-.5-23-5-26-12Z" />
    <path className="animal-spot" d="M74 39c13-4 26 3 29 13-4-1-9 0-13 2-8 4-16-.5-16-15Z" stroke="none" />
    <path d="M89 69c-5 4-12 6-20 4m-1-8c-4 1-7 3-8 6" />
    <g className="animal-head">
      <path className="animal-surface" d="M22 46c-2-6-3-14-3-20 0-2 2-3 4-2l16 10c4-.5 8-.5 12 .4l12-9c2-2 4-.3 4 2l-2 21c3 4 4 8 3 12-2 9-12 14-25 14-14 0-25-5-27-14-.8-4 1-9 6-14Z" />
      <path className="animal-spot" stroke="none" d="m24 30 9 6-8 4Zm39 1-9 6 8 4Z" />
      <path d="m21 55-9-2m9 6-10 2m49-6 10-2m-10 6 10 2" strokeWidth="1.1" />
      <Face />
    </g>
    <path className="animal-surface" d="M41 70c-3 1-5 4-4 6 1 3 8 3 12 2 5-1 4-6 1-7m10 1c-3 .5-5 2-4 4 1 3 8 4 12 2" />
  </>;
}

function DogDrawing() {
  return <>
    <path className="animal-surface animal-tail" d="M88 62c16 3 24-4 25-12 0-2-1-4-3-4-3 0-2 6-7 8-3 2-6 1-11-1Z" />
    <path className="animal-surface" d="M43 62c8-14 20-24 40-23 16 1 24 12 20 25-4 13-25 17-44 15-10-1-17-6-16-17Z" />
    <path className="animal-spot" d="M69 47c5-9 17-8 24-4 8 7 6 17-1 18-5 .5-8-3-12-4s-13-4-11-10Z" stroke="none" />
    <path d="M87 70c-6 3-12 4-18 2" />
    <g className="animal-head">
      <path className="animal-surface" d="M23 47c2-11 10-18 21-17 13 0 22 9 22 21 0 14-10 20-25 20-15 0-25-5-25-12 0-5 3-9 7-12Z" />
      <path className="animal-spot" d="M30 32c-7-3-12 1-14 7-3 8-2 19 5 20 4 .5 7-4 7-9 0-8 6-13 2-18Zm26 1c7-3 14 2 16 10 2 7 0 16-6 16-5 0-6-7-6-11s-7-11-4-15Z" />
      <Face />
    </g>
    <path className="animal-surface" d="M30 69c-4 1-7 4-6 7s9 4 14 2 5-6 1-8m16 2c-4 1-6 4-3 6 2 2 11 2 14-1" />
    <path d="M54 68c3-1 6-3 8-5" stroke="var(--animal-pop)" strokeWidth="2.7" />
  </>;
}

function RabbitDrawing() {
  return <>
    <path className="animal-surface animal-tail" d="M94 57c3-5 8-9 13-6 3 2 3 5 3 7 5 0 7 5 4 8-4 5-11 7-19 4Z" />
    <path className="animal-surface" d="M45 62c8-20 24-28 42-22 11 3 17 14 14 25-4 11-21 17-35 15-13-1-21-7-21-18Z" />
    <path d="M88 72c-5 2-11 2-15 1m-3-9c-6 2-8 4-9 7" />
    <g className="animal-head">
      <path className="animal-surface" d="M29 37c-4-10-8-23-4-30 2-5 7-4 10 1 4 6 5 13 6 22h3c2-13 5-21 10-23 6-3 10 3 8 12-1 5-4 12-7 18 7 5 11 11 11 18 0 12-12 18-24 18-15 0-25-7-25-18 0-8 5-14 12-18Z" />
      <path className="animal-spot" stroke="none" d="M29 12c-2 2 0 11 4 18l4-1c-1-9-6-19-8-17Zm26 0c2 0 1 8-3 17l-4-1c1-6 5-16 7-16Z" />
      <Face />
    </g>
    <path className="animal-surface" d="M33 70c-4 2-6 5-4 7s9 3 14 1c4-2 3-6 0-7m10 1c-4 1-6 4-3 6s10 2 14-1" />
  </>;
}

function HamsterDrawing() {
  return <>
    <path className="animal-surface" d="M38 59c2-19 17-31 37-28 17 2 28 14 25 28-3 16-16 22-36 21-17-1-28-7-26-21Z" />
    <path className="animal-spot" stroke="none" d="M67 32c-1 10 5 17 14 18 5 1 12 .5 17 3-2-13-15-22-31-21Z" />
    <path d="M90 70c-3 3-9 4-13 3" />
    <g className="animal-head">
      <path className="animal-surface" d="M22 41c-6-3-7-8-4-12 4-6 11-4 15 0a32 32 0 0 1 16 0c5-5 11-5 15-1 4 4 3 10-2 13 4 3 8 8 8 14 0 11-12 17-29 17-16 0-27-6-27-17 0-6 3-10 8-14Z" />
      <path className="animal-spot" stroke="none" d="M22 31c-1 2 0 4 3 5l4-4c-2-3-5-3-7-1Zm36-1c2-1 4 0 4 2 0 2-2 3-4 4l-4-4Z" />
      <Face />
    </g>
    <path className="animal-surface" d="M38 69c-4 1-7 4-6 7 1 3 9 4 14 2 4-1 4-5 2-7m13 2c-4 1-6 4-3 6 3 1 9 1 13-1" />
  </>;
}

function BirdDrawing({ walking }: { walking: boolean }) {
  return <>
    <path className="animal-surface animal-tail" d="M43 63C25 65 16 60 10 51c8 1 17 3 26 2-5-3-9-7-11-12l22 11Z" />
    <path className="animal-surface" d="M30 58c0-10 13-16 25-20 8-14 22-20 35-15 9 3 14 10 13 20 0 19-14 32-35 36-17 3-38-7-38-21Z" />
    <path className="animal-spot" d="M46 58c8-7 15-10 25-8 1 8-7 16-16 17-4 .5-7-1-9-3" />
    <path d="M73 25c2-6 7-9 12-10m-3 8c4-4 8-5 13-4" />
    <path className="animal-spot" d="m102 42 12 5-12 5Z" />
    <Face bird />
    <path className="animal-feet" d="M58 78v6m-4 0h8m10-6v6m-4 0h8" />
    {walking && <path className="animal-spot animal-carried-heart" d="M109 55c-5-6-10 1 0 8 10-7 5-14 0-8Z" />}
  </>;
}

const drawings: Record<AnimalSpecies, (walking: boolean) => ReactNode> = {
  cat: () => <CatDrawing />,
  dog: () => <DogDrawing />,
  rabbit: () => <RabbitDrawing />,
  hamster: () => <HamsterDrawing />,
  bird: (walking) => <BirdDrawing walking={walking} />,
};

export function Animal({ species, behavior = "curious", state, interactive = false, className = "", label }: AnimalProps) {
  const wrapper = useRef<HTMLElement>(null);
  const setWrapper = useCallback((element: HTMLElement | null) => { wrapper.current = element; }, []);
  const clickTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [tapped, setTapped] = useState(false);
  const expression = state ?? (tapped ? "excited" : behavior === "sleeping" ? "sleeping" : behavior === "celebrating" ? "celebrating" : "curious");

  useEffect(() => {
    if (wrapper.current) return observeAnimation(wrapper.current);
  }, []);

  useEffect(() => () => clearTimeout(clickTimer.current), []);

  function wake() {
    clearTimeout(clickTimer.current);
    setTapped(true);
    clickTimer.current = setTimeout(() => setTapped(false), 900);
  }

  const attributes = {
    className: `shelter-animal ${className}`,
    "data-species": species,
    "data-behavior": behavior,
    "data-state": expression,
    "data-can-wake": state === undefined && behavior === "sleeping" ? "true" : undefined,
    "data-stretch": tapped ? "true" : undefined,
  };

  const art = (
    <svg className="animal-drawing" viewBox="0 0 124 88" fill="none" aria-hidden="true" focusable="false">
      <g className="animal-life" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        {drawings[species](behavior === "walking")}
      </g>
      <g className="animal-snooze" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M66 16l5-1-4 5 5-.8m3-10 6-1-5 6 6-1" />
      </g>
      <g className="animal-celebration" stroke="var(--animal-pop)" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
        <path d="M35 14c-5-5-9 1 0 6 9-5 5-11 0-6ZM71 8v7m-3.5-3.5h7M93 15l3-5m2 10 5-1" />
      </g>
      <g className="animal-waiting" fill="var(--animal-pop)">
        <circle cx="69" cy="17" r="1.6" /><circle cx="76" cy="15" r="1.6" /><circle cx="83" cy="13" r="1.6" />
      </g>
    </svg>
  );

  if (interactive) {
    return (
      <button {...attributes} ref={setWrapper} type="button" onClick={wake} aria-label={label ?? `Wake the ${species}`}>
        {art}
      </button>
    );
  }

  return <span {...attributes} ref={setWrapper} aria-hidden="true">{art}</span>;
}
