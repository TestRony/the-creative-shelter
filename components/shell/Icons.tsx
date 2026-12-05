import type { SVGProps } from "react";

export function ShelterMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 42 42" fill="none" aria-hidden="true" {...props}>
      <path d="M7 19.5 21 7l14 12.5V32a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 25v-7l5 3a9.2 9.2 0 0 1 6 0l5-3v7c0 4-3 6-8 6s-8-2-8-6z" fill="currentColor" />
      <path d="M17 25h.1m7.8 0h.1" stroke="var(--mark-inner, #ff7a30)" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function Arrow({ direction = "right", ...props }: SVGProps<SVGSVGElement> & { direction?: "up" | "right" | "down" | "diagonal" }) {
  const paths = { up: "M12 20V4m-6 6 6-6 6 6", right: "M4 12h16m-6-6 6 6-6 6", down: "M12 4v16m-6-6 6 6 6-6", diagonal: "M5 19 19 5M8 5h11v11" };
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true" {...props}>
      <path d={paths[direction]} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
