"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { siteBasePath } from "@/content/site";

export function RouteTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const commit = useRef<(() => void) | null>(null);
  const destination = useRef<string | null>(null);
  const previous = useRef(pathname);

  useLayoutEffect(() => {
    if (previous.current !== pathname) {
      previous.current = pathname;
      if (destination.current === pathname.replace(/\/$/, "")) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
      destination.current = null;
      commit.current?.();
    }
  }, [pathname]);

  useEffect(() => {
    const navigate = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const element = event.target;
      if (!(element instanceof Element)) return;
      const link = element.closest<HTMLAnchorElement>("a[data-room-link]");
      if (!link || link.target || link.download || !document.startViewTransition || destination.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches || document.querySelector('[data-shelter-reduced]')) return;
      const target = new URL(link.href);
      if (target.origin !== window.location.origin || !target.pathname.startsWith(siteBasePath + "/") || target.pathname === window.location.pathname) return;
      const targetPath = target.pathname.slice(siteBasePath.length);

      event.preventDefault();
      event.stopPropagation();
      destination.current = targetPath.replace(/\/$/, "");
      let timeout = 0;
      const transition = document.startViewTransition(() => new Promise<void>((resolve) => {
        const finish = () => {
          window.clearTimeout(timeout);
          commit.current = null;
          resolve();
        };
        commit.current = finish;
        timeout = window.setTimeout(finish, 900);
        router.push(targetPath + target.search + target.hash, { scroll: false });
      }));
      transition.ready.catch(() => {});
      transition.finished.catch(() => {}).finally(() => {
        document.documentElement.classList.remove("opening-room");
      });
      document.documentElement.classList.add("opening-room");
    };

    document.addEventListener("click", navigate, true);
    return () => document.removeEventListener("click", navigate, true);
  }, [router]);

  return null;
}
