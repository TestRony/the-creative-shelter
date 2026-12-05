"use client";

import { useEffect, useRef } from "react";
import { Paw } from "./Animal";
import { useMotionPreferences } from "./MotionProvider";
import "./cursor.css";

type CursorState = "normal" | "happy" | "excited" | "sleeping";

const finePointerQuery = "(hover: hover) and (pointer: fine)";
const interactiveSelector = "a[href], button, summary, select, label[for], [role='button'], [role='link'], [tabindex]:not([tabindex='-1']), [data-cursor-interactive]";
const editableSelector = "input:not([type='button'], [type='checkbox'], [type='color'], [type='file'], [type='image'], [type='radio'], [type='range'], [type='reset'], [type='submit']), textarea, [contenteditable]:not([contenteditable='false']), [role='textbox']";
const sleepDelay = 5000;
const excitementDuration = 420;
const pawDuration = 820;
const pawInterval = 160;
const pawDistance = 57;
const pawPoolSize = 7;

function CatFace() {
  return (
    <svg className="cat-cursor-drawing" viewBox="0 0 44 44" fill="none" aria-hidden="true" focusable="false">
      <g className="cursor-face" stroke="#202020" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path className="cursor-head" fill="#fff5e6" d="M8.1 20.3c-1.1-4.8-1.4-10.6-.6-14.8.2-1.3 1.3-1.8 2.4-1.1 3.3 2.1 6 5 8.5 7.3a21 21 0 0 1 8.4.1c2.5-2.5 5.2-5.1 8.5-7.1 1.2-.8 2.1-.1 2.3 1.2.6 4.2.1 9.7-1 14.4 2.3 3 3.3 6.4 2.3 9.3-1.8 5.7-8.3 9.3-16.6 9.3S7.4 35.3 5.6 29.6c-1-3 .1-6.4 2.5-9.3Z" />
        <path className="cursor-ear cursor-ear-left" fill="#ff7a30" stroke="none" d="M10 8.9c2.3 1.5 4.1 3.3 5.5 4.9a12 12 0 0 0-4.7 3.1c-.6-2.8-.9-5.4-.8-8Z" />
        <path className="cursor-ear cursor-ear-right" fill="#ff7a30" stroke="none" d="M34.6 9c-2.2 1.5-4.1 3.3-5.6 4.9a12 12 0 0 1 4.8 3.1c.6-2.7.9-5.4.8-8Z" />
        <path className="cursor-whiskers" d="m7.4 27.7-5-1.5m5.2 4.2-4.8.7m33.9-3.4 5-1.5m-5.2 4.2 4.8.7" strokeWidth="1.25" />
        <path className="cursor-nose" fill="#ff7a30" d="M20.45 26.8c.6-.5 2.5-.5 3.1 0L22 28.25Z" strokeWidth="1.2" />
        <g className="cursor-expression cursor-expression-normal">
          <g className="cursor-blinking-eyes" fill="#202020" stroke="none"><ellipse cx="15.9" cy="23" rx="1.4" ry="2.08" /><ellipse cx="28.1" cy="23" rx="1.4" ry="2.08" /></g>
          <path d="M22 28.3v1.3q-1.4 2-3.1.3m3.1-.3q1.4 2 3.1.3" strokeWidth="1.15" />
        </g>
        <g className="cursor-expression cursor-expression-happy">
          <path d="M13.4 23.6q2.5-3.6 5 0m7.2 0q2.5-3.6 5 0m-11.9 6.3q3.3 4.3 6.6 0" strokeWidth="1.35" />
          <path fill="#ff7a30" stroke="none" d="M12.7 26.6c-2.6-.3-2.7 1.7-.5 2.1 2.1.4 2.8-1.8.5-2.1Zm18.6 0c2.6-.3 2.7 1.7.5 2.1-2.1.4-2.8-1.8-.5-2.1Z" />
        </g>
        <g className="cursor-expression cursor-expression-excited">
          <path fill="#ff7a30" d="m15.9 19.5.9 2.4 2.6 1-2.6.8-.9 2.6-.9-2.6-2.6-.8 2.6-1Zm12.2 0 .9 2.4 2.6 1-2.6.8-.9 2.6-.9-2.6-2.6-.8 2.6-1Z" strokeWidth="1.15" />
          <ellipse fill="#202020" cx="22" cy="31.9" rx="1.9" ry="2.1" strokeWidth="0.8" />
        </g>
        <g className="cursor-expression cursor-expression-sleeping">
          <path d="M13.4 22.6q2.5 3 5 0m7.2 0q2.5 3 5 0m-9.9 8.1q1.3 1.2 2.6 0" strokeWidth="1.25" />
        </g>
      </g>
      <g className="cursor-zzs" fill="none" stroke="#a64416" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        <path d="m34.4 1.9 3.5-.8-2.5 4.1 3.6-.8m2.6-5 4.7-1-3.3 5.4 4.8-1" />
      </g>
    </svg>
  );
}

export function CatCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const markRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const { reduceMotion, cursorOff } = useMotionPreferences();

  useEffect(() => {
    const cursorElement = cursorRef.current;
    if (reduceMotion || cursorOff || !cursorElement) return;

    const cursor = cursorElement;
    const root = document.documentElement;
    const finePointer = window.matchMedia(finePointerQuery);
    const marks = markRefs.current;
    const markAnimations: Animation[] = [];
    let nextPaw = 0;
    let side = 1;
    let pointerX = 0;
    let pointerY = 0;
    let trailX = 0;
    let trailY = 0;
    let trailTime = 0;
    let active = false;
    let asleep = false;
    let excited = false;
    let hovered = false;
    let frame: number | null = null;
    let sleepTimer: ReturnType<typeof setTimeout> | undefined;
    let clickTimer: ReturnType<typeof setTimeout> | undefined;

    function showState() {
      const state: CursorState = excited ? "excited" : asleep ? "sleeping" : hovered ? "happy" : "normal";
      if (cursor.dataset.state !== state) cursor.dataset.state = state;
    }

    function hide() {
      active = false;
      asleep = false;
      excited = false;
      hovered = false;
      clearTimeout(sleepTimer);
      clearTimeout(clickTimer);
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      cursor.dataset.visible = "false";
      showState();
      root.removeAttribute("data-cat-pointer");
    }

    function paint() {
      frame = null;
      cursor.style.transform = `translate3d(${pointerX - 22}px, ${pointerY - 27}px, 0)`;
      if (cursor.dataset.visible !== "true") {
        cursor.dataset.visible = "true";
        root.setAttribute("data-cat-pointer", "");
      }
    }

    function restartSleepTimer() {
      asleep = false;
      clearTimeout(sleepTimer);
      sleepTimer = setTimeout(() => {
        asleep = true;
        showState();
      }, sleepDelay);
    }

    function pawAt(x: number, y: number, angle: number, target: Element | null, burst = false) {
      const mark = marks[nextPaw];
      const index = nextPaw;
      nextPaw = (nextPaw + 1) % pawPoolSize;
      if (!mark || typeof mark.animate !== "function") return;

      const section = target?.closest("[data-theme], [data-section-theme], .section-dark");
      const dark = section?.matches("[data-theme='dark'], [data-section-theme='dark'], .section-dark") ?? false;
      const size = burst ? 17 : 12;
      mark.style.left = `${x - size / 2}px`;
      mark.style.top = `${y - size / 2}px`;
      mark.style.width = `${size}px`;
      mark.dataset.tone = dark ? "dark" : "light";
      markAnimations[index]?.cancel();

      markAnimations[index] = mark.animate([
        { opacity: 0, transform: `rotate(${angle}deg) scale(.67)`, offset: 0 },
        { opacity: burst ? 0.82 : 0.36, transform: `rotate(${angle}deg) scale(1)`, offset: 0.21 },
        { opacity: 0, transform: `rotate(${angle + 12}deg) scale(1.08)`, offset: 1 },
      ], { duration: burst ? 650 : pawDuration, easing: "ease-out" });
    }

    function leaveTrail(target: Element | null) {
      const dx = pointerX - trailX;
      const dy = pointerY - trailY;
      const distance = Math.hypot(dx, dy);
      const now = performance.now();
      if (distance < pawDistance || now - trailTime < pawInterval) return;

      const angle = Math.atan2(dy, dx) * 180 / Math.PI + 90;
      const offset = side * 6;
      pawAt(pointerX - (dx * 22 + dy * offset) / distance, pointerY - (dy * 22 - dx * offset) / distance, angle, target);
      side *= -1;
      trailX = pointerX;
      trailY = pointerY;
      trailTime = now;
    }

    function syncPointer(event: PointerEvent) {
      const target = event.target instanceof Element ? event.target : null;
      if (!finePointer.matches || event.pointerType === "touch" || document.hidden || target?.closest(editableSelector)) {
        hide();
        return null;
      }

      const firstMove = !active;
      const moved = pointerX !== event.clientX || pointerY !== event.clientY;
      pointerX = event.clientX;
      pointerY = event.clientY;
      active = true;
      hovered = Boolean(target?.closest(interactiveSelector));

      if (firstMove) {
        trailX = pointerX;
        trailY = pointerY;
        trailTime = performance.now();
      }
      if (firstMove || moved) restartSleepTimer();
      if (moved && event.type === "pointermove") leaveTrail(target);
      if (frame === null) frame = requestAnimationFrame(paint);
      showState();
      return target;
    }

    function click(event: PointerEvent) {
      const target = syncPointer(event);
      if (!active || event.button !== 0) return;

      excited = true;
      restartSleepTimer();
      showState();
      pawAt(pointerX + 13, pointerY - 10, 17, target, true);
      clearTimeout(clickTimer);
      clickTimer = setTimeout(() => {
        excited = false;
        showState();
      }, excitementDuration);
    }

    function leave(event: PointerEvent) {
      if (!event.relatedTarget) hide();
    }

    function keyboard(event: KeyboardEvent) {
      if (event.key === "Tab") hide();
    }

    function clear() {
      hide();
      for (const animation of markAnimations) animation?.cancel();
    }

    document.addEventListener("pointermove", syncPointer, { passive: true });
    document.addEventListener("pointerover", syncPointer, { passive: true });
    document.addEventListener("pointerdown", click, { passive: true });
    document.addEventListener("pointerout", leave, { passive: true });
    document.addEventListener("pointercancel", hide, { passive: true });
    document.addEventListener("keydown", keyboard);
    document.addEventListener("visibilitychange", clear);
    window.addEventListener("blur", clear);
    finePointer.addEventListener("change", clear);

    return () => {
      document.removeEventListener("pointermove", syncPointer);
      document.removeEventListener("pointerover", syncPointer);
      document.removeEventListener("pointerdown", click);
      document.removeEventListener("pointerout", leave);
      document.removeEventListener("pointercancel", hide);
      document.removeEventListener("keydown", keyboard);
      document.removeEventListener("visibilitychange", clear);
      window.removeEventListener("blur", clear);
      finePointer.removeEventListener("change", clear);
      clear();
    };
  }, [reduceMotion, cursorOff]);

  return (
    <div className="cat-pointer-overlay" aria-hidden="true">
      <div className="cat-paw-trail">
        {Array.from({ length: pawPoolSize }, (_, index) => (
          <span key={index} className="cat-trail-mark" ref={(element) => { markRefs.current[index] = element; }}>
            <Paw />
          </span>
        ))}
      </div>
      <div className="cat-cursor" ref={cursorRef} data-visible="false" data-state="normal"><CatFace /></div>
    </div>
  );
}
