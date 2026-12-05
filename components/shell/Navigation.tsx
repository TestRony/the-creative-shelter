"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { homeSection, navigation, site } from "@/content/site";
import { Animal, Paw } from "@/components/animals/Animal";
import { Arrow, ShelterMark } from "./Icons";

const brandWords = site.name.split(" ");

export function Navigation() {
  const pathname = usePathname();
  const home = pathname === "/";
  const activeRoom = pathname.startsWith("/rooms/") ? "rooms" : "";
  const [current, setCurrent] = useState("home");
  const active = home ? current : activeRoom;
  const [theme, setTheme] = useState("light");
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-theme]"));
    const update = () => {
      frame = 0;
      const threshold = Math.max(95, (header.current?.offsetHeight ?? 76) + 37);
      const section = sections.findLast((item) => item.getBoundingClientRect().top <= threshold);
      const target = section?.dataset.theme ?? "light";
      setTheme(target === "dark" || target === "orange" ? target : "light");
      setCurrent(home ? (section?.id || "home") : activeRoom);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    const observer = new ResizeObserver(queue);
    const main = document.querySelector("main");
    if (main) observer.observe(main);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [activeRoom, home, pathname]);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 870px)");
    const closeOnDesktop = () => {
      if (!mobile.matches && dialog.current?.open) dialog.current.close();
    };
    mobile.addEventListener("change", closeOnDesktop);
    return () => mobile.removeEventListener("change", closeOnDesktop);
  }, []);

  const linkTo = (id: string) => (home ? `#${id}` : homeSection(id));
  const closeMenu = () => {
    dialog.current?.close();
  };

  return (
    <header className="site-header" ref={header} data-nav-theme={theme}>
      <div className="site-nav container">
        <Link href={linkTo("home")} aria-label={`${site.name} home`} className="brand">
          <span className="brand-icon"><ShelterMark /></span>
          <span className="brand-type"><span>{brandWords.slice(0, -1).join(" ")}{" "}</span><span>{brandWords.at(-1)}</span></span>
        </Link>
        <nav aria-label="Main navigation" className="desktop-nav">
          {navigation.map(({ id, label }) => (
              <Link key={id} href={linkTo(id)} aria-current={active === id ? "location" : undefined} className="nav-link">
              {label}
              {active === id && <Paw className="nav-active-paw" />}
            </Link>
          ))}
        </nav>
        <Link href={linkTo("contact")} className="nav-cta">Let’s Talk <Arrow direction="diagonal" /></Link>
        <button
          className="menu-trigger"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          ref={trigger}
          onClick={() => {
            dialog.current?.showModal();
            setMenuOpen(true);
          }}
        >
          Menu <span aria-hidden="true"><i /><i /></span>
        </button>
      </div>
      <dialog
        id="mobile-menu"
        className="mobile-menu"
        ref={dialog}
        aria-label="Shelter navigation"
        onClose={() => {
          setMenuOpen(false);
          trigger.current?.focus({ preventScroll: true });
        }}
      >
        <div className="mobile-menu-inner">
          <div className="mobile-menu-top">
            <span className="brand"><span className="brand-icon"><ShelterMark /></span><span className="brand-type">{site.name}</span></span>
            <button type="button" onClick={closeMenu} className="menu-close" aria-label="Close navigation">Close <span aria-hidden="true">×</span></button>
          </div>
          <nav aria-label="Mobile navigation" className="mobile-menu-links">
            {navigation.map(({ id, label }) => (
              <Link href={linkTo(id)} onClick={closeMenu} key={id} aria-current={active === id ? "location" : undefined}>
                {label}<Arrow direction="diagonal" />
              </Link>
            ))}
          </nav>
          <div className="mobile-menu-bottom">
            <span>{site.tagline}</span>
            <Animal species="cat" behavior="peeking" />
          </div>
        </div>
      </dialog>
    </header>
  );
}
